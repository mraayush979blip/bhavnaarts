import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

// Typical time until the splash is gone (video ~4.8s); used to delay home-page animations.
export const SPLASH_MAX_MS = 5200;
// If the video hasn't actually started by now (slow network, autoplay blocked), skip the splash.
const START_TIMEOUT_MS = 4000;

// Lets other parts of the page (e.g. the hero video) wait until the splash is gone,
// so they don't compete with the splash video for bandwidth and decoding.
let splashDone = false;
const doneListeners = new Set<() => void>();
export function whenSplashDone(cb: () => void): () => void {
    if (splashDone) {
        cb();
        return () => { };
    }
    doneListeners.add(cb);
    return () => doneListeners.delete(cb);
}
/**
 * The splash plays only when a visitor lands on the home page, and only once per browser session.
 * Deep links (e.g. /gallery) and refreshes open straight away.
 */
const SEEN_KEY = 'bhavna_splash_seen';
export function shouldShowSplash(): boolean {
    if (window.location.pathname !== '/') return false;
    try { return sessionStorage.getItem(SEEN_KEY) !== '1'; } catch { return true; }
}
export let splashShown = false;
export function skipSplash() { markSplashDone(); }
function markSplashDone() {
    if (splashDone) return;
    splashDone = true;
    doneListeners.forEach((cb) => cb());
    doneListeners.clear();
}

export default function SplashScreen({ onDone }: { onDone: () => void }) {
    const videoRef = useRef<HTMLVideoElement>(null);
    // The hand stays hidden until the video is really moving, so the first frame never sits frozen on screen.
    const [revealed, setRevealed] = useState(false);

    useEffect(() => {
        splashShown = true;
        try { sessionStorage.setItem(SEEN_KEY, '1'); } catch { /* private mode: splash just shows again next time */ }
        const video = videoRef.current;
        let endCap: ReturnType<typeof setTimeout> | undefined;
        const finish = () => {
            markSplashDone();
            onDone();
        };
        const startCap = setTimeout(finish, START_TIMEOUT_MS);
        const onTime = () => {
            if (!video || video.currentTime < 0.05) return;
            video.removeEventListener('timeupdate', onTime);
            setRevealed(true);
            clearTimeout(startCap);
            // Safety net in case 'ended' never fires (e.g. the stream stalls mid-way).
            endCap = setTimeout(finish, ((video.duration || 5) + 1.5) * 1000);
        };
        if (video) {
            video.addEventListener('timeupdate', onTime);
            video.addEventListener('ended', finish);
            video.addEventListener('error', finish);
            video.play().catch(() => { });
        }
        return () => {
            clearTimeout(startCap);
            clearTimeout(endCap);
            video?.removeEventListener('timeupdate', onTime);
            video?.removeEventListener('ended', finish);
            video?.removeEventListener('error', finish);
        };
    }, [onDone]);

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            style={{
                position: 'fixed',
                inset: 0,
                // Warm henna-cream backdrop: lighter behind the hand, deeper towards the edges
                background: 'radial-gradient(ellipse at center, #fffaf4 0%, #f8ebdd 55%, #efd9c3 100%)',
                zIndex: 9999,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                overflow: 'hidden',
            }}
        >
            <style>{`
                @keyframes splash-spin { to { transform: rotate(360deg); } }
                .splash-mandala {
                    position: absolute;
                    width: min(70vmax, 900px);
                    aspect-ratio: 1;
                    background: url('/splash-mandala.svg') center / contain no-repeat;
                    opacity: 0.09;
                    pointer-events: none;
                    animation: splash-spin 60s linear infinite;
                }
                .splash-mandala.tl { top: 0; left: 0; translate: -45% -45%; }
                .splash-mandala.br { bottom: 0; right: 0; translate: 45% 45%; animation-direction: reverse; }
                @media (prefers-reduced-motion: reduce) { .splash-mandala { animation: none; } }
            `}</style>
            <div className="splash-mandala tl" aria-hidden="true" />
            <div className="splash-mandala br" aria-hidden="true" />

            <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                preload="auto"
                style={{
                    opacity: revealed ? 1 : 0,
                    transform: revealed ? 'scale(1)' : 'scale(0.96)',
                    transition: 'opacity 0.6s ease-out, transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
                    position: 'relative',
                    display: 'block',
                    height: '82vh',
                    maxWidth: '92vw',
                    objectFit: 'contain',
                    // The clip has a white background; multiply makes the white take on the cream backdrop.
                    mixBlendMode: 'multiply',
                }}
            >
                <source src="/videos/splash.mp4" type="video/mp4" />
            </video>
        </motion.div>
    );
}
