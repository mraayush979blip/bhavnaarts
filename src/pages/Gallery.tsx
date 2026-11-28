import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Expand } from 'lucide-react';
import { SITE_URL } from '../lib/site';
import { useSEO } from '../hooks/useSEO';
import { galleryCategories, galleryItems, gallerySrc, type GalleryItem } from '../lib/galleryData';

const catLabel = (id: string) => galleryCategories.find(c => c.id === id)?.label ?? '';

/** "All" view: take one photo from each category in turn, so the grid feels varied. */
function interleaved(items: GalleryItem[]): GalleryItem[] {
    const groups = galleryCategories.map(c => items.filter(i => i.cat === c.id));
    const out: GalleryItem[] = [];
    for (let i = 0; out.length < items.length; i++) groups.forEach(g => { if (g[i]) out.push(g[i]); });
    return out;
}

function Tile({ item, index, feature, onOpen }: { item: GalleryItem; index: number; feature: boolean; onOpen: () => void }) {
    const [loaded, setLoaded] = useState(false);
    return (
        <motion.figure
            className={`gal-tile ${feature ? 'is-feature' : ''}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: (index % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
        >
            <button type="button" className="gal-tile-btn" onClick={onOpen} aria-label={`Open ${catLabel(item.cat)} photo`}>
                <span className="gal-tile-frame">
                    {/* Blurred preview paints instantly; the real photo fades in over it */}
                    <span className="gal-tile-blur" style={{ backgroundImage: `url(${item.blur})` }} aria-hidden="true" />
                    <img
                        src={gallerySrc(item.id, 'sm')}
                        // Only the big feature tile may need the large file; normal tiles stay on the small one.
                        srcSet={feature ? `${gallerySrc(item.id, 'sm')} 560w, ${gallerySrc(item.id, 'lg')} 1400w` : undefined}
                        sizes={feature ? '(max-width: 760px) 100vw, 50vw' : undefined}
                        alt={catLabel(item.cat)}
                        width={item.w}
                        height={item.h}
                        loading={index < 8 ? 'eager' : 'lazy'}
                        fetchPriority={index < 4 ? 'high' : 'auto'}
                        decoding="async"
                        className={loaded ? 'is-loaded' : ''}
                        onLoad={() => setLoaded(true)}
                    />
                    <span className="gal-tile-shade" />
                    <span className="gal-tile-meta">
                        <span className="gal-tile-label">{catLabel(item.cat)}</span>
                        <span className="gal-tile-icon"><Expand size={16} /></span>
                    </span>
                </span>
            </button>
        </motion.figure>
    );
}

function Lightbox({ items, index, onClose, onIndex }: {
    items: GalleryItem[]; index: number; onClose: () => void; onIndex: (i: number) => void;
}) {
    const item = items[index];
    const [loadedId, setLoadedId] = useState<string | null>(null);
    const touchX = useRef<number | null>(null);
    const prev = useCallback(() => onIndex((index - 1 + items.length) % items.length), [index, items.length, onIndex]);
    const next = useCallback(() => onIndex((index + 1) % items.length), [index, items.length, onIndex]);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            else if (e.key === 'ArrowLeft') prev();
            else if (e.key === 'ArrowRight') next();
        };
        window.addEventListener('keydown', onKey);
        const overflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = overflow; };
    }, [onClose, prev, next]);

    // Warm up the neighbours so arrowing through feels instant.
    useEffect(() => {
        [items[(index + 1) % items.length], items[(index - 1 + items.length) % items.length]]
            .forEach(n => { const im = new Image(); im.src = gallerySrc(n.id, 'lg'); });
    }, [index, items]);

    return (
        <motion.div
            className="gal-lb"
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            onTouchStart={e => { touchX.current = e.touches[0].clientX; }}
            onTouchEnd={e => {
                if (touchX.current === null) return;
                const dx = e.changedTouches[0].clientX - touchX.current;
                touchX.current = null;
                if (Math.abs(dx) > 50) (dx > 0 ? prev : next)();
            }}
        >
            <div className="gal-lb-top" onClick={e => e.stopPropagation()}>
                <span className="gal-lb-count">{index + 1} / {items.length}</span>
                <button type="button" className="gal-lb-btn" onClick={onClose} aria-label="Close"><X size={22} /></button>
            </div>

            <button type="button" className="gal-lb-btn gal-lb-nav prev" onClick={e => { e.stopPropagation(); prev(); }} aria-label="Previous photo"><ChevronLeft size={28} /></button>

            <motion.div
                key={item.id}
                className="gal-lb-stage"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                onClick={e => e.stopPropagation()}
            >
                <div className="gal-lb-imgwrap" style={{ aspectRatio: `${item.w} / ${item.h}` }}>
                    {/* Small version shows instantly (already cached from the grid); large fades in over it. */}
                    <img className="gal-lb-img gal-lb-img-sm" src={gallerySrc(item.id, 'sm')} alt="" />
                    <img
                        className={`gal-lb-img gal-lb-img-lg ${loadedId === item.id ? 'is-loaded' : ''}`}
                        src={gallerySrc(item.id, 'lg')}
                        alt={catLabel(item.cat)}
                        onLoad={() => setLoadedId(item.id)}
                    />
                </div>
                <figcaption className="gal-lb-cap">
                    <span className="gal-lb-cat">{catLabel(item.cat)}</span>
                    <a href={item.source} target="_blank" rel="noopener noreferrer" className="gal-lb-credit">Photo: {item.credit}</a>
                </figcaption>
            </motion.div>

            <button type="button" className="gal-lb-btn gal-lb-nav next" onClick={e => { e.stopPropagation(); next(); }} aria-label="Next photo"><ChevronRight size={28} /></button>
        </motion.div>
    );
}

export default function Gallery() {
    useSEO({
        title: 'Mehndi Gallery | Bhavna Arts, Ujjain',
        description: 'Browse bridal, Arabic, minimal, feet and full-arm mehndi by Bhavna Arts, mehndi artist in Ujjain. Find your design and book your date.',
        url: `${SITE_URL}/gallery`,
    });

    // ?style=bridal (from the home page panels) opens the gallery on that style.
    const [params] = useSearchParams();
    const initial = params.get('style');
    const [filter, setFilter] = useState<string>(galleryCategories.some(c => c.id === initial) ? initial! : 'all');
    const [open, setOpen] = useState<number | null>(null);

    const items = useMemo(
        () => (filter === 'all' ? interleaved(galleryItems) : galleryItems.filter(i => i.cat === filter)),
        [filter],
    );
    const counts = useMemo(() => {
        const m: Record<string, number> = { all: galleryItems.length };
        galleryItems.forEach(i => { m[i.cat] = (m[i.cat] ?? 0) + 1; });
        return m;
    }, []);
    const close = useCallback(() => setOpen(null), []);

    return (
        <div className="gal">
            <header className="gal-hero">
                <div className="gal-hero-mandala" aria-hidden="true" />
                <motion.div
                    className="gal-hero-in"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                    <div className="gal-eyebrow"><span />Our Work<span /></div>
                    <h1 className="gal-title">The Mehndi Gallery</h1>
                    <p className="gal-sub">Every design here was drawn by hand, one fine line at a time. Browse by style, tap a photo to see the detail up close.</p>
                </motion.div>
            </header>

            <nav className="gal-filters" aria-label="Filter by style">
                {[{ id: 'all', label: 'All' }, ...galleryCategories].map(c => (
                    <button
                        key={c.id}
                        type="button"
                        className={`gal-chip ${filter === c.id ? 'is-on' : ''}`}
                        aria-pressed={filter === c.id}
                        onClick={() => setFilter(c.id)}
                    >
                        {c.label}<span className="gal-chip-n">{counts[c.id] ?? 0}</span>
                    </button>
                ))}
            </nav>

            {/* Uniform 4:5 tiles in a fixed grid; the first photo is a 2x2 feature. Re-keyed on filter so tiles animate in fresh. */}
            <div className="gal-grid" key={filter}>
                {items.map((it, i) => (
                    <Tile key={it.id} item={it} index={i} feature={i === 0 && items.length >= 5} onOpen={() => setOpen(i)} />
                ))}
            </div>

            <section className="gal-cta">
                <h2>Found a design you love?</h2>
                <p>Send us the photo and your date. We will tailor it to your hands, your outfit and your occasion.</p>
                <Link to="/general-enquiry" className="gal-cta-btn">Book your mehndi <span>➔</span></Link>
            </section>

            {open !== null && <Lightbox items={items} index={open} onClose={close} onIndex={setOpen} />}
        </div>
    );
}
