// Demo data for Bhavna Arts, used when Supabase env vars are not set.
// Prices and timings are placeholders - confirm with the artist.
export const previewCategories = [
  { id: 'c1', name: 'Bridal Mehndi' },
  { id: 'c2', name: 'Party & Festive' },
]

type Design = {
  title: string
  cat: number
  imgs: [string, string]
  short: string
  description: string
  spec: string
  coverage: string
  uses: string
}

const img = (name: string) => `/images/mehndi/${name}.webp`

const designs: Design[] = [
  {
    title: 'Bridal Full Hand Mehndi', cat: 0, imgs: [img('design-bridal-full-1'), img('design-bridal-full-2')],
    short: 'Intricate full-hand bridal designs with dulha-dulhan figures, mandalas and fine jaali work.',
    description: 'Our signature bridal mehndi covers both hands front and back, up to the elbow. Every design is planned with the bride: names hidden in the pattern, dulha-dulhan figures, doli, kalash, peacocks or a theme of your choice.\n\nWe use fresh, home-made organic henna paste for a deep, dark stain that lasts.',
    spec: '• Both hands, front & back, up to elbow\n• Custom elements: names, portraits, wedding story\n• Fresh organic henna paste\n• Time: approx. 4 – 6 hours',
    coverage: 'Starting from ₹5,100 (demo price)',
    uses: '• Shaadi & mehndi raat\n• Engagement / sagai\n• Home visits across Ujjain\n• Aftercare tips for the darkest colour',
  },
  {
    title: 'Arabic Mehndi', cat: 1, imgs: [img('design-arabic-1'), img('design-arabic-2')],
    short: 'Bold, flowing Arabic trails with shading and open space. Elegant and quick to apply.',
    description: 'Arabic mehndi uses bold floral trails, leaves and shaded strokes that flow diagonally across the hand. It looks rich but leaves skin visible, so it is perfect when you want something stylish without a full bridal look.',
    spec: '• One or both hands, front or back\n• Bold outlines with shading\n• Time: approx. 20 – 40 minutes per hand',
    coverage: 'Starting from ₹501 per hand (demo price)',
    uses: '• Karwa Chauth, Teej, Eid, Diwali\n• Sangeet and family functions\n• Guests at weddings',
  },
  {
    title: 'Simple & Minimal Mehndi', cat: 1, imgs: [img('design-simple-1'), img('design-simple-2')],
    short: 'Small mandalas, finger caps and delicate patterns for a clean, modern look.',
    description: 'A single mandala on the palm, a delicate wrist band or simple finger caps. Minimal mehndi is quick, neat and very popular with college girls, working women and kids.',
    spec: '• Palm or back of hand\n• Mandalas, finger caps, bracelets\n• Time: approx. 10 – 20 minutes',
    coverage: 'Starting from ₹251 (demo price)',
    uses: '• Festivals and pujas\n• Kitty parties, birthdays\n• Kids and first-timers',
  },
  {
    title: 'Bridal Feet Mehndi', cat: 0, imgs: [img('design-feet-1'), img('design-feet-2')],
    short: 'Matching feet and leg designs to complete the bridal look.',
    description: 'Feet mehndi is designed to match the bride\'s hands: from a classic payal-style border to full coverage up to the calf. We keep the soles in the traditional style, with a matching pattern on top.',
    spec: '• Both feet, top and sole\n• Ankle, half-leg or up to calf\n• Time: approx. 1 – 2 hours',
    coverage: 'Starting from ₹1,500 (demo price)',
    uses: '• Bride and close family\n• Often booked together with bridal hands',
  },
  {
    title: 'Full Arm Designer Mehndi', cat: 0, imgs: [img('design-full-arm-1'), img('design-full-arm-2')],
    short: 'Detailed designs from fingertips to elbow, mixing jaali, florals and motifs.',
    description: 'For brides\' sisters, close family and anyone who wants a grand look without the full bridal story. Designs run from the fingertips to the elbow with jaali, florals, peacocks and lotus motifs.',
    spec: '• Up to elbow, front and back\n• Mix of jaali, florals and motifs\n• Time: approx. 1.5 – 2.5 hours',
    coverage: 'Starting from ₹2,100 (demo price)',
    uses: '• Bride\'s sisters and family\n• Engagement and reception\n• Destination and theme weddings',
  },
  {
    title: 'Floral & Mandala Mehndi', cat: 1, imgs: [img('design-floral-1'), img('design-floral-2')],
    short: 'Round mandalas and floral bunches, a timeless choice for every occasion.',
    description: 'A big mandala at the centre of the palm or back of the hand, finished with floral bunches and finger patterns. Timeless, symmetrical and beautiful in photos.',
    spec: '• Palm or back of hand\n• Central mandala with florals\n• Time: approx. 30 – 45 minutes per hand',
    coverage: 'Starting from ₹701 per hand (demo price)',
    uses: '• Festivals, Raksha Bandhan, Teej\n• Pre-wedding functions\n• Photoshoots',
  },
]

export const previewProducts = designs.map((d, i) => ({
  id: `m${i + 1}`,
  title: d.title,
  slug: d.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
  category_id: previewCategories[d.cat].id,
  categories: { name: previewCategories[d.cat].name },
  primary_image_url: d.imgs[0],
  hover_image_url: d.imgs[1],
  short_description: d.short,
  description: d.description,
  specification: d.spec,
  plant_and_origin: d.coverage,
  uses_and_benefits: d.uses,
  show_on_home: i < 4,
  product_categories: [] as unknown[],
  created_at: new Date(2026, 0, i + 1).toISOString(),
}))
