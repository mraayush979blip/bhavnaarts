import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

// Demo photos in /public/images/mehndi/ (see CREDITS.txt). Replace with Bhavna Arts' own work before launch.
const items = [
  { title: 'Organic Henna Paste', img: '/images/mehndi/why-application.webp',
    text: 'We prepare fresh henna paste at home from natural henna powder, essential oils and lemon-sugar. No chemicals, no black henna, safe for sensitive skin.' },
  { title: 'Dark, Long-lasting Colour', img: '/images/mehndi/why-bridal-hands.webp',
    text: 'Fresh paste and the right aftercare give a rich maroon stain that deepens over two days and stays beautiful through all your functions.' },
  { title: 'Custom Bridal Designs', img: '/images/mehndi/why-bridal-detail.webp',
    text: 'Your names, your love story, dulha-dulhan figures, doli or a theme of your choice. Every bridal design is planned with you before the big day.' },
  { title: 'Fine, Neat Detailing', img: '/images/mehndi/why-art-detail.webp',
    text: 'Clean lines, fine jaali and balanced patterns that look stunning up close and in your wedding photos.' },
  { title: 'Home Visits in Ujjain', img: '/images/mehndi/why-artist-at-work.webp',
    text: 'We come to your home or venue anywhere in Ujjain, with a team for large families and wedding guests.' },
  { title: 'Every Style & Budget', img: '/images/mehndi/why-arabic-back.webp',
    text: 'From a quick Arabic trail to full bridal mehndi, there is a design for every occasion: shaadi, sagai, Karwa Chauth, Teej, Eid and Diwali.' },
];

export default function WhyUs() {
  const [active, setActive] = useState(0);
  const mediaRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Mobile: the photo is pinned, so switch the active item automatically as the list scrolls past it.
  useEffect(() => {
    const onScroll = () => {
      if (window.innerWidth > 900 || !mediaRef.current) return;
      // The active item's text must stay visible *below* the pinned photo, so trigger a bit further down.
      const bottom = mediaRef.current.getBoundingClientRect().bottom;
      // Use overall scroll progress through the list (not each item's moving position),
      // so expanding / collapsing paragraphs can't trigger a chain of switches.
      const first = itemRefs.current[0];
      const last = itemRefs.current[items.length - 1];
      if (!first || !last) return;
      const top = first.getBoundingClientRect().top;
      const height = last.getBoundingClientRect().bottom - top;
      const line = bottom + height / items.length - 12; // active item's top always sits just under the pinned block
      const p = Math.min(0.9999, Math.max(0, (line - top) / height));
      const idx = Math.floor(p * items.length);
      setActive(prev => (prev === idx ? prev : idx));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section className="why2">
      <div className="why2-inner">
        {/* On mobile the heading is pinned together with the photo */}
        <div className="why2-stick" ref={mediaRef}>
          <h2 className="why2-heading why2-heading-m">Why Bhavna Arts</h2>
          <div className="why2-media">
            {items.map((it, i) => (
              <img key={it.img} src={it.img} alt={it.title} loading="lazy" className={i === active ? 'is-on' : ''} />
            ))}
          </div>
        </div>

        <div className="why2-text">
          <h2 className="why2-heading why2-heading-d">Why Bhavna Arts</h2>
          {items.map((it, i) => (
            <div key={it.title} ref={el => { itemRefs.current[i] = el; }} className={`why2-item ${i === active ? 'is-active' : ''}`}
              onMouseEnter={() => setActive(i)} onClick={() => setActive(i)}>
              <span className="why2-idx">.0{i + 1}</span>
              <h3 className="why2-title">{it.title}</h3>
              <div className="why2-body"><div className="why2-body-in"><p>{it.text}</p></div></div>
            </div>
          ))}
          <Link to="/general-enquiry" className="why2-cta">Book your date <span>➔</span></Link>
        </div>
      </div>
    </section>
  );
}
