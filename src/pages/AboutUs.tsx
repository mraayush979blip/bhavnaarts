import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SITE_URL } from '../lib/site';
import { useSEO } from '../hooks/useSEO';

// Placeholder portrait and bio - replace with Bhavna's real photo and story.
const ARTIST = {
    name: 'Bhavna Agnihotri',
    role: 'Founder & Mehndi Artist',
    photo: '/images/about/bhavna-agnihotri.webp',
};

const FACTS = [
    { n: '10+', l: 'Years of experience' },
    { n: '50+', l: 'Design styles' },
    { n: '100%', l: 'Organic henna' },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function AboutUs() {
    useSEO({
        title: 'About Bhavna Arts | Bhavna Agnihotri, Mehndi Artist in Ujjain',
        description: 'Meet Bhavna Agnihotri, founder of Bhavna Arts in Ujjain, creating bridal, Arabic and party mehndi with fresh organic henna.',
        url: `${SITE_URL}/about-us`,
    });

    return (
        <div className="ab">
            <section className="ab-hero">
                <div className="ab-inner">
                    <motion.div
                        className="ab-portrait"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, ease }}
                    >
                        <div className="ab-arch" aria-hidden="true">
                            <div className="ab-arch-mandala" />
                        </div>
                        <img src={ARTIST.photo} alt={`${ARTIST.name}, ${ARTIST.role} at Bhavna Arts`} className="ab-photo" />
                        <div className="ab-badge">
                            <span className="ab-badge-n">500+</span>
                            <span className="ab-badge-l">happy<br />brides</span>
                        </div>
                    </motion.div>

                    <motion.div
                        className="ab-text"
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, delay: 0.15, ease }}
                    >
                        <div className="ab-eyebrow"><span />Meet the artist</div>
                        <h1 className="ab-name">{ARTIST.name}</h1>
                        <p className="ab-role">{ARTIST.role}, Bhavna Arts</p>

                        <p className="ab-lead">Every design begins with your story.</p>
                        <p>
                            Bhavna has been applying mehndi for more than ten years. What started with designing for family and
                            friends in Ujjain has grown into one of the city's trusted names for bridal and festive mehndi.
                        </p>
                        <p>
                            For her, mehndi is more than a design. It is part of the celebration: the songs, the laughter and the
                            blessings of the family. That is why every bridal design is planned together with the bride, from hidden
                            names and portraits to the little details that make it hers.
                        </p>
                        <p>
                            The henna paste is made fresh at home from natural ingredients, so it is safe for the skin and leaves a
                            deep, long-lasting colour. Whether it is a grand wedding, Karwa Chauth, Teej, Eid or a small family
                            function, Bhavna and her team come to you anywhere in Ujjain.
                        </p>

                        <div className="ab-facts">
                            {FACTS.map(f => (
                                <div key={f.l} className="ab-fact">
                                    <span className="ab-fact-n">{f.n}</span>
                                    <span className="ab-fact-l">{f.l}</span>
                                </div>
                            ))}
                        </div>

                        <div className="ab-actions">
                            <Link to="/general-enquiry" className="ab-btn ab-btn-solid">Book your mehndi <span>➔</span></Link>
                            <Link to="/gallery" className="ab-btn ab-btn-ghost">See her work</Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            <motion.section
                className="ab-quote"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.8, ease }}
            >
                <blockquote>
                    “Mehndi fades, but the memories it is part of stay forever. I am honoured to be part of yours.”
                </blockquote>
                <cite>— {ARTIST.name}</cite>
            </motion.section>
        </div>
    );
}
