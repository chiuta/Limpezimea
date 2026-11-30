// Generează og-image.png (1200×630) DIN datele existente ale paginii (titlu, descriere, autor, limbi din index.html).
// Rulare: node scripts/make-og.mjs   (cere `sharp`; SHARP_ROOT opțional). Nu pune în imagine nimic care nu e în pagină.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(process.env.SHARP_ROOT || import.meta.url);
const sharp = require('sharp');
const html = fs.readFileSync(path.join(R, 'index.html'), 'utf8');
const meta = (a, n) => { const m = html.match(new RegExp('<meta ' + a + '="' + n + '" content="([^"]*)"')); return m ? m[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"') : ''; };
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const title = (meta('property', 'og:title').split('—')[0] || 'Limpezimea').trim();
const kind = (meta('property', 'og:title').split('—')[1] || '').trim();
const author = meta('name', 'author');
const desc = meta('property', 'og:description');
const langs = (desc.match(/RO·EN·FR·IT·ES·PT·DE·HU/) || [''])[0].replace(/·/g, ' · ');
const wrap = (s, n) => { const w = s.split(' '), o = []; let l = ''; for (const x of w) { if ((l + ' ' + x).trim().length > n && l) { o.push(l); l = x; } else l = (l + ' ' + x).trim(); } if (l) o.push(l); return o; };
const lines = wrap(desc.replace(/\s*Ediție în opt limbi.*$/, ''), 52).slice(0, 3);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#0c1011"/><rect x="28" y="28" width="1144" height="574" fill="none" stroke="#2b3436" stroke-width="3"/>
<rect x="80" y="96" width="110" height="6" fill="#dc8c4c"/>
<text x="80" y="250" font-family="Georgia,'DejaVu Serif',serif" font-size="108" fill="#f1ece2">${esc(title)}</text>
<text x="80" y="310" font-family="Georgia,'DejaVu Serif',serif" font-size="38" fill="#dc8c4c">${esc(kind)}${kind && author ? ' · ' : ''}${esc(author)}</text>
${lines.map((l, i) => `<text x="80" y="${384 + i * 44}" font-family="Georgia,'DejaVu Serif',serif" font-size="32" fill="#b9b4a8">${esc(l)}</text>`).join('')}
<text x="80" y="570" font-family="'DejaVu Sans',Arial,sans-serif" font-size="28" fill="#8d9a9c">${esc(langs)}</text>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile(path.join(R, 'og-image.png'));
console.log('og-image.png scris');
