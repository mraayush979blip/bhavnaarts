// After `vite build`: write a copy of index.html for each public page with that page's own
// title / description / canonical, so Google sees correct tags even before JavaScript runs.
import fs from 'fs';
import path from 'path';

const BASE = (process.env.SITE_URL || 'https://bhavnaarts.in').replace(/\/$/, '');
const dist = 'dist';
const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

const pages = {
  'gallery': ['Mehndi Gallery | Bhavna Arts, Ujjain', 'Browse bridal, Arabic, minimal, feet and full-arm mehndi by Bhavna Arts, mehndi artist in Ujjain. Find your design and book your date.'],
  'about-us': ['About Bhavna Arts | Bhavna Agnihotri, Mehndi Artist in Ujjain', 'Meet Bhavna Agnihotri, founder of Bhavna Arts in Ujjain, creating bridal, Arabic and party mehndi with fresh organic henna.'],
  'contact-us': ['Contact Bhavna Arts | Book Mehndi in Ujjain', 'Contact Bhavna Arts to book bridal, Arabic or party mehndi in Ujjain. Home visits and group bookings.'],
  'general-enquiry': ['Book Mehndi | Bhavna Arts, Ujjain', 'Book bridal, Arabic or party mehndi with Bhavna Arts in Ujjain. Share your date and occasion.'],
};

for (const [route, [title, desc]] of Object.entries(pages)) {
  const url = `${BASE}/${route}`;
  let out = html
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta name="title" content=")[^"]*"/, `$1${title}"`)
    .replace(/(<meta name="description" content=")[^"]*"/, `$1${desc}"`)
    .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${url}"`)
    .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`)
    .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${title}"`)
    .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${desc}"`)
    .replace(/(<meta property="twitter:url" content=")[^"]*"/, `$1${url}"`)
    .replace(/(<meta property="twitter:title" content=")[^"]*"/, `$1${title}"`)
    .replace(/(<meta property="twitter:description" content=")[^"]*"/, `$1${desc}"`);
  fs.mkdirSync(path.join(dist, route), { recursive: true });
  fs.writeFileSync(path.join(dist, route, 'index.html'), out);
}
console.log(`Wrote per-page meta for ${Object.keys(pages).length} pages.`);
