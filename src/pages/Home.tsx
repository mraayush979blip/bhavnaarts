import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import WhyUs from '../components/WhyUs';
import UsedFor from '../components/UsedFor';
import { gallerySrc } from '../lib/galleryData';

const APP_START_TIME = Date.now();

function AnimatedCounter({ end, suffix = '', delayOnLoad = false }: { end: number; suffix?: string, delayOnLoad?: boolean }) {
    const [count, setCount] = useState(0);
    const [isInView, setIsInView] = useState(false);
    const ref = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsInView(true);
                    observer.disconnect(); // Only trigger once
                }
            },
            { threshold: 0 }
        );
        if (ref.current) {
            observer.observe(ref.current);
        }
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isInView) return;
        if (end <= 0) {
            setCount(end);
            return;
        }

        let startTime: number | null = null;
        const duration = 1500; // 1.5s animation
        let reqId: number;

        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const percentage = Math.min(progress / duration, 1);
            
            // Ease-out quad function for smooth deceleration
            const easeOut = percentage * (2 - percentage);
            
            setCount(Math.floor(easeOut * end));

            if (progress < duration) {
                reqId = requestAnimationFrame(animate);
            } else {
                setCount(end);
            }
        };

        // Add 800ms base delay + whatever is left of the splash screen
        let finalDelay = 50; // default standard delay
        
        if (delayOnLoad) {
            const timeSinceStart = Date.now() - APP_START_TIME;
            const splashDuration = SPLASH_MAX_MS;
            const remainingSplashTime = Math.max(0, splashDuration - timeSinceStart);
            finalDelay = remainingSplashTime + 800;
        }

        const startDelay = setTimeout(() => {
            reqId = requestAnimationFrame(animate);
        }, finalDelay);

        return () => {
            clearTimeout(startDelay);
            if (reqId) cancelAnimationFrame(reqId);
        };
    }, [end, isInView]);

    return <span ref={ref} style={{ display: 'inline-block', minWidth: '1.2em' }}>{count}{suffix}</span>;
}

import { SITE_URL } from '../lib/site';
import { useSEO } from '../hooks/useSEO';
import { SPLASH_MAX_MS, whenSplashDone } from '../components/SplashScreen';

const HERO_SLIDES = 5;

// Home "styles" showcase: each panel opens the gallery filtered to that style.
const STYLES = [
    { cat: 'bridal', title: 'Bridal Mehndi', imgs: ['g08', 'g01'],
      text: 'Full hands and feet with names, dulha-dulhan figures and fine jaali work, planned with you for the big day.' },
    { cat: 'arabic', title: 'Arabic Mehndi', imgs: ['g13', 'g14'],
      text: 'Bold, flowing trails with shading and open space. Elegant, quick and perfect for festivals.' },
    { cat: 'minimal', title: 'Simple & Minimal', imgs: ['g19', 'g18'],
      text: 'Mandalas, finger caps and delicate bands for a clean, modern look.' },
    { cat: 'feet', title: 'Feet Mehndi', imgs: ['g24', 'g25'],
      text: 'Matching feet and leg designs that complete the bridal look.' },
];
const panelSrcSet = (id: string) => `${gallerySrc(id, 'sm')} 640w, ${gallerySrc(id, 'lg')} 1400w`;

export default function Home() {
    // Hold the heavy hero video until the splash is gone so the splash animation stays smooth.
    const [heroReady, setHeroReady] = useState(false);
    useEffect(() => whenSplashDone(() => setHeroReady(true)), []);

    // Hero slideshow: CSS crossfade + slow zoom (smooth, GPU-driven). Slides after the first
    // load only once the splash is gone. 'srcSet' serves the smaller file on phones.
    const [heroSlide, setHeroSlide] = useState(0);
    useEffect(() => {
        if (!heroReady) return;
        const t = setInterval(() => setHeroSlide(i => (i + 1) % HERO_SLIDES), 3000);
        return () => clearInterval(t);
    }, [heroReady]);
    useSEO({
        title: "Bhavna Arts | Bridal & Party Mehndi Artist in Ujjain",
        description: "Bhavna Arts: bridal, Arabic and party mehndi in Ujjain. Organic henna, dark long-lasting colour, home visits. Book your mehndi today.",
        url: `${SITE_URL}/`
    });

    
    const [activeStyle, setActiveStyle] = useState(0);

    return (
        <div style={{ paddingBottom: '0' }}>
            {/* HERO SECTION - looping video */}
            <div className="hero-video-wrapper">
                <div className="hero-slides" aria-hidden="true">
                    {Array.from({ length: HERO_SLIDES }, (_, i) => (i === 0 || heroReady) && (
                        <img
                            key={i}
                            className={`hero-slide ${i === heroSlide ? 'is-on' : ''}`}
                            src={`/images/mehndi/hero-${i + 1}.webp`}
                            srcSet={`/images/mehndi/hero-${i + 1}-m.webp 1024w, /images/mehndi/hero-${i + 1}.webp 1920w`}
                            sizes="100vw"
                            alt=""
                            fetchPriority="low" // let the splash video download first
                        />
                    ))}
                </div>
                <div className="hero-video-overlay" />
                <div className="hero-video-content">
                    <div className="hero-badge-container">
                        <span className="hero-badge-line"></span>
                        MEHNDI ARTIST · UJJAIN
                    </div>
                    <h1 style={{ fontSize: 'clamp(34px, 4.2vw, 84px)', color: '#1a1a1a', margin: '0 0 6px 0', fontWeight: 700, lineHeight: 1.05, letterSpacing: '-1.5px' }}>
                        Mehndi that tells
                    </h1>
                    <h1 style={{ fontSize: 'clamp(34px, 4.2vw, 84px)', color: '#1a1a1a', margin: '0 0 6px 0', fontWeight: 700, lineHeight: 1.05, letterSpacing: '-1.5px' }}>
                        your story.
                    </h1>
                    <h1 style={{ fontSize: 'clamp(34px, 4.2vw, 84px)', color: '#8a3b12', margin: '0 0 22px 0', fontWeight: 500, fontStyle: 'italic', lineHeight: 1.05, letterSpacing: '-1.5px' }}>
                        Dark. Detailed. Yours.
                    </h1>
                    <p style={{ fontSize: 'clamp(15px, 1.2vw, 22px)', color: '#444', lineHeight: 1.6, marginBottom: '28px', maxWidth: '640px', fontWeight: 500 }}>
                        Bridal, Arabic and party mehndi by Bhavna Arts, made with fresh organic henna for a deep, long-lasting colour. Home visits across Ujjain.
                    </p>
                    <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                        <Link to="/gallery" style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: '#8a3b12', color: '#fff', padding: '14px 28px', borderRadius: '4px', textDecoration: 'none', fontWeight: 600, fontSize: '15px' }}>
                            View Gallery ➔
                        </Link>
                        <Link to="/general-enquiry" style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: '#fff', border: '1px solid #e2d3c6', color: '#8a3b12', padding: '14px 28px', borderRadius: '4px', textDecoration: 'none', fontWeight: 600, fontSize: '15px' }}>
                            Book Now ➔
                        </Link>
                    </div>
                </div>
            </div>

            {/* STATS STRIP */}
            <div className="container" style={{ maxWidth: '1680px', width: '96%', margin: '0 auto', padding: 0 }}>
                <div className="hero-stats-strip">
                    {[
                        { end: 500, suffix: '+', label: 'Brides decorated' },
                        { end: 10, suffix: '+', label: 'Years of experience' },
                        { end: 100, suffix: '%', label: 'Organic henna paste' },
                        { end: 50, suffix: '+', label: 'Design styles' },
                    ].map((s, i) => (
                        <div key={i} className="hero-stats-item">
                            <h4><AnimatedCounter end={s.end} suffix={s.suffix} delayOnLoad={i === 0} /></h4>
                            <p>{s.label}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* PRODUCT SHOWCASE - expanding panels */}
            <div className="container" style={{ maxWidth: '1680px', width: '96%', margin: '80px auto 0', padding: '0', scrollMarginTop: '100px' }}>
                <div style={{ marginBottom: '30px', textAlign: 'center' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', fontSize: '12px', color: '#8a3b12', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '15px' }}>
                        <span style={{ display: 'inline-block', width: '40px', height: '1px', backgroundColor: '#8a3b12' }}></span>
                        MEHNDI STYLES
                        <span style={{ display: 'inline-block', width: '40px', height: '1px', backgroundColor: '#8a3b12' }}></span>
                    </div>
                    <h2 className="section-title" style={{ fontSize: 'clamp(24px, 2.6vw, 44px)', color: '#1a1a1a', margin: '0 0 5px 0', fontWeight: 600, letterSpacing: '-1px', lineHeight: 1.2 }}>
                        Every hand, a work of art.
                    </h2>
                    <h2 className="section-title-italic" style={{ fontSize: 'clamp(20px, 2.2vw, 36px)', color: '#b07a2a', margin: 0, fontWeight: 400, fontStyle: 'italic', letterSpacing: '-0.5px' }}>
                        Every occasion, a memory.
                    </h2>
                </div>

                <div className="showcase" onMouseLeave={() => setActiveStyle(0)}>
                    {STYLES.map((st, idx) => (
                        <div
                            key={st.cat}
                            className={`showcase-panel ${activeStyle === idx ? 'is-active' : ''}`}
                            onMouseEnter={() => setActiveStyle(idx)}
                            onClick={() => setActiveStyle(idx)}
                        >
                            <img className="showcase-img showcase-img-primary" src={gallerySrc(st.imgs[0])} srcSet={panelSrcSet(st.imgs[0])} sizes="(max-width: 760px) 100vw, 50vw" alt={st.title} loading="lazy" />
                            <img className="showcase-img showcase-img-hover" src={gallerySrc(st.imgs[1])} srcSet={panelSrcSet(st.imgs[1])} sizes="(max-width: 760px) 100vw, 50vw" alt="" loading="lazy" />
                            <div className="showcase-shade" />
                            <span className="showcase-num">0{idx + 1}</span>
                            <span className="showcase-vertical-title">{st.title}</span>
                            <div className="showcase-content">
                                <h3>{st.title}</h3>
                                <p>{st.text}</p>
                                <div className="showcase-actions">
                                    <Link to={`/gallery?style=${st.cat}`} className="showcase-btn showcase-btn-light">View in Gallery ➔</Link>
                                    <Link to="/general-enquiry" className="showcase-btn showcase-btn-green" onClick={e => e.stopPropagation()}>Book Now</Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div style={{ textAlign: 'center', margin: '40px 0 90px' }}>
                    <Link to="/gallery" className="view-all-btn">Explore the gallery <span>➔</span></Link>
                </div>
            </div>


            {/* WHERE OUR SHEETS ARE USED */}
            <UsedFor />

            {/* WHY BHAVNA ARTS */}
            <WhyUs />

        </div>
    );
}
