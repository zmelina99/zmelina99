#!/usr/bin/env node
// Regenerates the two banner SVGs in ../assets (the only graphics left) from the
// graded art in src/ and the original accessible names in src/content.json. Run: node scripts/build-assets.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const n = (x) => +x.toFixed(2);

const here = dirname(fileURLToPath(import.meta.url));
const out = (f, s) => writeFileSync(join(here, '..', 'assets', f), s);
const content = JSON.parse(readFileSync(join(here, 'src/content.json'), 'utf8'));
// Original accessible names, per output file (never rewritten).
const head = (w, h, label, extra = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg"${extra} width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">\n<title>${label}</title>\n`;

// ---------- Banners ----------
// The lettering is baked into the supplied artwork, so it is untouched; only
// sun glow and a thin border are layered over the graded art
// (see prep-banners.sh), never over the lettering.
function banner(file, jpg, W, H, rx) {
  const img = readFileSync(join(here, 'src', jpg)).toString('base64');
  const label = esc(content.aria[file]);
  return head(W, H, label, ' xmlns:xlink="http://www.w3.org/1999/xlink"') +
`<defs>
<clipPath id="r"><rect width="${W}" height="${H}" rx="${rx}"/></clipPath>
<radialGradient id="sun" gradientUnits="userSpaceOnUse" cx="${n(W * 0.63)}" cy="${n(-H * 0.05)}" r="${n(H * 0.85)}"><stop offset="0" stop-color="#FFF6DA" stop-opacity=".22"/><stop offset=".55" stop-color="#B3E8E8" stop-opacity=".06"/><stop offset="1" stop-color="#B3E8E8" stop-opacity="0"/></radialGradient>
</defs>
<g clip-path="url(#r)">
<image width="${W}" height="${H}" href="data:image/jpeg;base64,${img}"/>
<rect width="${W}" height="${H}" fill="url(#sun)"/>
</g>
<rect x="0.75" y="0.75" width="${W - 1.5}" height="${H - 1.5}" rx="${rx}" fill="none" stroke="#4DCCCC" stroke-opacity=".35" stroke-width="1.5"/>
</svg>
`;
}

out('banner.svg', banner('banner', 'banner.jpg', 1600, 534, 27));
out('banner-mobile.svg', banner('banner-mobile', 'banner-mobile.jpg', 1200, 400, 30));
console.log('assets regenerated');
