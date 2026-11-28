import { motion } from 'framer-motion';

// Placeholder content - confirm with the artist.
const uses = [
  { name: 'Shaadi', crops: 'Bridal hands & feet, family, guests', note: 'Full bridal package with team' },
  { name: 'Sagai & Engagement', crops: 'Bride, groom name in design', note: 'Elegant half-hand designs' },
  { name: 'Karwa Chauth & Teej', crops: 'Arabic, mandala, traditional', note: 'Group bookings at home' },
  { name: 'Eid & Diwali', crops: 'Arabic trails, floral, minimal', note: 'Quick festive designs' },
  { name: 'Baby Shower & Godh Bharai', crops: 'Mother-to-be, family', note: 'Special baby-themed motifs' },
  { name: 'Parties & Kitty', crops: 'Minimal, finger caps, glitter', note: 'Fast designs for groups' },
];

export default function UsedFor() {
  return (
    <section className="uf">
      <div className="uf-inner">
        <motion.div className="uf-head" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }}>
          <div className="uf-eyebrow">Occasions</div>
          <h2>Mehndi for every celebration</h2>
          <p>From the grand bridal mehndi raat to a quick festive design, Bhavna Arts brings the right style to every occasion.</p>
        </motion.div>

        <ul className="uf-list">
          {uses.map((u, i) => (
            <motion.li key={u.name} className="uf-row"
              initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.6, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}>
              <span className="uf-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="uf-name">{u.name}</span>
              <span className="uf-crops">{u.crops}</span>
              <span className="uf-note">{u.note}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
