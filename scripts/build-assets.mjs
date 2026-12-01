#!/usr/bin/env node
// Regenerates every graphic in ../assets: two banners (water + whale shark art from
// prep-banners.sh, with the name set as live serif text and a layered light-ray
// overlay) and three workflow illustrations (hand-drawn vector).
// Run: sh scripts/prep-banners.sh && node scripts/build-assets.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const out = (f, s) => writeFileSync(join(here, '..', 'assets', f), s);
const img = (f) => readFileSync(join(here, 'src', f)).toString('base64');

// Shared palette: deep navy, pale aqua, mint, and one small touch of warm sand.
const C = { navy: '#0B1F33', panel: '#12304F', card: '#0E2742', aqua: '#BFE9EC', mint: '#7FE0C0', sand: '#E8C98F', white: '#F6EFE2' };
const SERIF = "'Iowan Old Style', 'Palatino Linotype', Georgia, 'Times New Roman', serif";
const SANS = "-apple-system, 'Segoe UI', Helvetica, Arial, sans-serif";

const svg = (w, h, label, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">\n<title>${label}</title>\n${body}\n</svg>\n`;

// ---------- Banners ----------
function banner(file, base, W, H, rx, label, name) {
  const rays = [0.1, 0.22, 0.34].map((k, i) =>
    `<polygon points="${W * k},0 ${W * (k + 0.05)},0 ${W * (k - 0.12)},${H} ${W * (k - 0.22)},${H}" fill="url(#ray)" opacity="${0.5 - i * 0.12}"/>`).join('');
  out(file, svg(W, H, label, `<defs>
<clipPath id="r"><rect width="${W}" height="${H}" rx="${rx}"/></clipPath>
<linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8FFF8" stop-opacity=".16"/><stop offset="1" stop-color="#E8FFF8" stop-opacity="0"/></linearGradient>
<radialGradient id="sun" cx="${W * 0.28}" cy="0" r="${W * 0.5}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#FFF6DA" stop-opacity=".22"/><stop offset="1" stop-color="#FFF6DA" stop-opacity="0"/></radialGradient>
</defs>
<g clip-path="url(#r)">
<image width="${W}" height="${H}" href="data:image/jpeg;base64,${img(base)}"/>
<rect width="${W}" height="${H}" fill="url(#sun)"/>${rays}
${name}
</g>
<rect x=".75" y=".75" width="${W - 1.5}" height="${H - 1.5}" rx="${rx}" fill="none" stroke="${C.mint}" stroke-opacity=".3" stroke-width="1.5"/>`));
}
const nameText = (x, y1, y2, size) => `<g font-family="${SERIF}" font-size="${size}" fill="${C.white}" letter-spacing="-1.5">
<text x="${x}" y="${y1}">Melina</text><text x="${x}" y="${y2}">Zellweger</text></g>
<rect x="${x}" y="${y2 + size * 0.28}" width="${size * 0.55}" height="4" rx="2" fill="${C.mint}"/>`;
banner('banner.svg', 'banner-base.jpg', 1600, 400, 24, 'Melina Zellweger, with a whale shark gliding through sunlit teal water', nameText(90, 168, 292, 124));
banner('banner-mobile.svg', 'banner-mobile-base.jpg', 1200, 560, 28, 'Melina Zellweger, with a whale shark gliding through sunlit teal water', nameText(70, 172, 300, 142));

// ---------- Workflow illustrations (480x360) ----------
const frame = (body) => `<rect x="1.5" y="1.5" width="477" height="357" rx="26" fill="${C.card}" stroke="${C.aqua}" stroke-opacity=".28" stroke-width="3"/>\n${body}`;
const person = (cx, tone) => `<circle cx="${cx}" cy="128" r="26" fill="${tone}"/><path d="M${cx - 52} 214 Q${cx - 52} 164 ${cx} 164 Q${cx + 52} 164 ${cx + 52} 214 Z" fill="${tone}" opacity=".85"/>`;

out('step-1-understand.svg', svg(480, 360, 'A client conversation turning into a project wireframe', frame(`
${person(92, C.aqua)}${person(388, C.mint)}
<g fill="none" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<path d="M52 36 h80 a22 22 0 0 1 22 22 v6 a22 22 0 0 1 -22 22 h-44 l-22 20 v-20 h-14 a22 22 0 0 1 -22 -22 v-6 a22 22 0 0 1 22 -22z" stroke="${C.aqua}"/>
<path d="M428 36 h-80 a22 22 0 0 0 -22 22 v6 a22 22 0 0 0 22 22 h44 l22 20 v-20 h14 a22 22 0 0 0 22 -22 v-6 a22 22 0 0 0 -22 -22z" stroke="${C.mint}"/>
<circle cx="388" cy="61" r="18" stroke="${C.mint}"/><circle cx="388" cy="61" r="8" stroke="${C.mint}"/>
</g>
<circle cx="388" cy="61" r="3.5" fill="${C.mint}"/>
<text x="92" y="76" text-anchor="middle" font-family="${SANS}" font-weight="700" font-size="40" fill="${C.aqua}">?</text>
<path d="M240 118 v66" stroke="${C.sand}" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 12"/>
<path d="M224 176 l16 18 l16 -18" fill="none" stroke="${C.sand}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="138" y="208" width="204" height="130" rx="14" fill="${C.panel}" stroke="${C.aqua}" stroke-width="4"/>
<circle cx="158" cy="226" r="4.5" fill="${C.sand}"/><circle cx="174" cy="226" r="4.5" fill="${C.aqua}"/><circle cx="190" cy="226" r="4.5" fill="${C.aqua}"/>
<rect x="156" y="244" width="92" height="58" rx="8" fill="none" stroke="${C.mint}" stroke-width="3.5"/>
<path d="M156 244 L248 302 M248 244 L156 302" stroke="${C.mint}" stroke-width="3" opacity=".55"/>
<path d="M264 254 h58 M264 272 h58 M264 290 h40" stroke="${C.aqua}" stroke-width="6" stroke-linecap="round"/>
<rect x="156" y="314" width="44" height="13" rx="5" fill="${C.sand}"/><rect x="208" y="314" width="44" height="13" rx="5" fill="${C.aqua}" opacity=".6"/><rect x="260" y="314" width="44" height="13" rx="5" fill="${C.aqua}" opacity=".6"/>`)));

out('step-2-build.svg', svg(480, 360, 'A phone and desktop app connected through an API', frame(`
<rect x="178" y="40" width="270" height="172" rx="14" fill="${C.panel}" stroke="${C.aqua}" stroke-width="4"/>
<circle cx="196" cy="58" r="4.5" fill="${C.sand}"/><circle cx="212" cy="58" r="4.5" fill="${C.aqua}"/><circle cx="228" cy="58" r="4.5" fill="${C.aqua}"/>
<path d="M196 84 h30 M196 102 h30 M196 120 h30" stroke="${C.aqua}" stroke-width="6" stroke-linecap="round"/>
<rect x="244" y="76" width="184" height="88" rx="8" fill="${C.card}" stroke="${C.mint}" stroke-width="3"/>
<path d="M246 160 L296 112 L328 142 L356 118 L426 160 Z" fill="${C.mint}" opacity=".75"/>
<rect x="244" y="174" width="56" height="24" rx="6" fill="${C.aqua}" opacity=".55"/><rect x="308" y="174" width="56" height="24" rx="6" fill="${C.aqua}" opacity=".55"/><rect x="372" y="174" width="56" height="24" rx="6" fill="${C.aqua}" opacity=".55"/>
<rect x="156" y="212" width="314" height="14" rx="7" fill="${C.aqua}" opacity=".75"/>
<rect x="44" y="84" width="112" height="208" rx="22" fill="${C.navy}" stroke="${C.aqua}" stroke-width="4"/>
<rect x="88" y="94" width="24" height="5" rx="2.5" fill="${C.aqua}" opacity=".6"/>
<rect x="58" y="112" width="84" height="64" rx="8" fill="${C.panel}"/>
<path d="M58 176 L86 140 L104 158 L120 142 L142 176 Z" fill="${C.mint}" opacity=".8"/>
<circle cx="70" cy="196" r="6" fill="${C.aqua}"/><path d="M84 196 h48 M84 212 h34" stroke="${C.aqua}" stroke-width="6" stroke-linecap="round"/>
<circle cx="70" cy="230" r="6" fill="${C.sand}"/><path d="M84 230 h48" stroke="${C.aqua}" stroke-width="6" stroke-linecap="round"/>
<rect x="62" y="262" width="22" height="16" rx="5" fill="${C.mint}"/><rect x="92" y="262" width="22" height="16" rx="5" fill="${C.mint}" opacity=".5"/><rect x="122" y="262" width="22" height="16" rx="5" fill="${C.mint}" opacity=".5"/>
<path d="M100 292 V324 H196 M284 324 H313 V226" fill="none" stroke="${C.mint}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="100" cy="292" r="6" fill="${C.mint}"/><circle cx="313" cy="226" r="6" fill="${C.mint}"/>
<rect x="196" y="302" width="88" height="44" rx="22" fill="${C.navy}" stroke="${C.sand}" stroke-width="3.5"/>
<text x="240" y="332" text-anchor="middle" font-family="${SANS}" font-weight="700" font-size="24" letter-spacing="1" fill="${C.sand}">API</text>`)));

out('step-3-ship.svg', svg(480, 360, 'A release marker on a monitoring chart, with the line stable after release', frame(`
<rect x="40" y="58" width="400" height="258" rx="16" fill="${C.panel}" stroke="${C.aqua}" stroke-opacity=".5" stroke-width="3"/>
<path d="M60 110 H420 M60 160 H420 M60 210 H420 M60 260 H420" stroke="${C.aqua}" stroke-opacity=".14" stroke-width="2"/>
<path d="M60 292 H420" stroke="${C.aqua}" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>
<path d="M240 74 V292" stroke="${C.sand}" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"/>
<path d="M240 214 L262 236 C290 240 320 232 352 236 S400 234 420 236 V292 H240 Z" fill="${C.mint}" opacity=".14"/>
<path d="M60 220 L82 168 L102 238 L128 142 L150 236 L176 120 L200 226 L222 176 L240 212 L262 236 C290 240 320 232 352 236 S400 234 420 236" fill="none" stroke="${C.mint}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="240" cy="212" r="11" fill="${C.navy}" stroke="${C.sand}" stroke-width="4"/>
<rect x="176" y="26" width="128" height="44" rx="22" fill="${C.sand}"/>
<path d="M200 56 l7 -16 l7 16 l-7 -4 z" fill="${C.navy}"/>
<text x="258" y="55" text-anchor="middle" font-family="${SANS}" font-weight="700" font-size="20" fill="${C.navy}">Release</text>`)));
console.log('assets regenerated');
