#!/usr/bin/env node
// Regenerates every SVG in ../assets from src/content.json (copy, verbatim from
// the original assets), src/metrics.json and theme.mjs. Run: node scripts/build-assets.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { FONT, SHAPE, THEMES, esc, n } from './theme.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const out = (f, s) => writeFileSync(join(here, '..', 'assets', f), s);
const content = JSON.parse(readFileSync(join(here, 'src/content.json'), 'utf8'));
const metrics = JSON.parse(readFileSync(join(here, 'src/metrics.json'), 'utf8'));
// Original accessible names, per output file (never rewritten).
const aria = (name) => {
  const a = content.aria[name] ?? content.aria[name.replace(/-(light|dark)$/, '-light')];
  return esc(a);
};
const head = (w, h, label, extra = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg"${extra} width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">\n<title>${label}</title>\n`;

function card(id, t, x, y, w, h) {
  return `<rect x="${n(x + 0.75)}" y="${n(y + 0.75)}" width="${n(w - 1.5)}" height="${n(h - 1.5)}" rx="${SHAPE.radius}" fill="url(#${id})" stroke="${t.border}" stroke-width="${SHAPE.border}"/>`;
}
const surfaceDef = (id, t) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.surfaceTop}"/><stop offset="1" stop-color="${t.surfaceBottom}"/></linearGradient>`;

// ---------- Impact ----------
function impact(layout, mode) {
  const t = THEMES[mode];
  const cols = layout === 'desktop' ? 3 : 2;
  const W = layout === 'desktop' ? 960 : 640;
  const gap = 18, cw = (W - gap * (cols - 1)) / cols, ch = 194, rows = 6 / cols;
  const H = rows * ch + (rows - 1) * 18;
  const label = aria(`impact-${layout}-${mode}`);
  let s = head(W, H, label) + `<defs>${surfaceDef('s', t)}</defs>\n`;
  content.impact.forEach(([fig, l1, l2], i) => {
    const X = (i % cols) * (cw + gap), Y = Math.floor(i / cols) * (ch + gap);
    const cx = X + cw / 2, y0 = Y;
    const wf = metrics[fig] * 72 / 78;
    s += card('s', t, X, Y, cw, ch);
    s += `<text x="${n(cx)}" y="${y0 + 94}" text-anchor="middle" font-family="${FONT.serif}" font-size="72" font-weight="500" fill="${t.metric}" textLength="${n(wf)}" lengthAdjust="spacing" style="font-variant-numeric:lining-nums">${esc(fig)}</text>`;
    s += `<text x="${n(cx)}" y="${y0 + 140}" text-anchor="middle" font-family="${FONT.sans}" font-size="27" font-weight="500" fill="${t.ink}" textLength="${metrics[l1]}" lengthAdjust="spacingAndGlyphs">${esc(l1)}</text>`;
    s += `<text x="${n(cx)}" y="${y0 + 174}" text-anchor="middle" font-family="${FONT.sans}" font-size="27" fill="${t.muted}" textLength="${metrics[l2]}" lengthAdjust="spacingAndGlyphs">${esc(l2)}</text>`;
  });
  return s + '\n</svg>\n';
}

// ---------- Stack ----------
function stack(layout, mode) {
  const t = THEMES[mode];
  const W = layout === 'desktop' ? 1160 : 660;
  const padX = 52, maxRight = W - padX, ph = 44, gx = 10, gy = 12;
  let s = '', y = 62;
  s += `<text x="32" y="${y}" font-family="${FONT.sans}" font-size="24" font-weight="500" fill="${t.muted}"><tspan fill="${t.accent}">const</tspan> expertise <tspan fill="${t.muted}">=</tspan> {</text>`;
  y += 34; // header → first key
  content.stack.forEach((g, gi) => {
    y += gi ? 22 : 0;
    s += `<text x="${padX}" y="${y}" font-family="${FONT.sans}" font-size="23" font-weight="600" fill="${t.coral}">${esc(g.key)}<tspan fill="${t.muted}">:</tspan></text>`;
    y += 16;
    let x = padX;
    for (const p of g.pills) {
      const w = Math.ceil(p.tl + 36.4);
      if (x + w > maxRight && x > padX) { x = padX; y += ph + gy; }
      const fill = p.core ? t.coreFill : t.softFill, stroke = p.core ? t.coreStroke : t.softStroke;
      s += `<rect x="${x + 0.75}" y="${y + 0.75}" width="${w - 1.5}" height="${ph - 1.5}" rx="${(ph - 1.5) / 2}" fill="${fill}" stroke="${stroke}" stroke-width="${SHAPE.border}"/>`;
      s += `<text x="${n(x + w / 2)}" y="${y + 30.75}" text-anchor="middle" font-family="${FONT.sans}" font-size="25" font-weight="${p.core ? 600 : 400}" fill="${p.core ? t.coreText : t.softText}" textLength="${p.tl}" lengthAdjust="spacingAndGlyphs">${esc(p.t)}</text>`;
      x += w + gx;
    }
    y += ph + 18;
  });
  y += 20;
  s += `<text x="32" y="${y}" font-family="${FONT.sans}" font-size="24" font-weight="500" fill="${t.muted}">};</text>`;
  // legend (fixed text widths so the layout is font-independent)
  const wCore = 46, wWork = 188, fs = 22;
  const workX = W - 36 - wWork, dot2 = workX - 16, coreX = dot2 - 8 - 24 - wCore, dot1 = coreX - 16;
  const ly = y - 7;
  s += `<circle cx="${dot1}" cy="${ly}" r="8" fill="${t.coreFill}" stroke="${t.coreStroke}" stroke-width="1.5"/><text x="${coreX}" y="${y}" font-family="${FONT.sans}" font-size="${fs}" fill="${t.muted}" textLength="${wCore}" lengthAdjust="spacingAndGlyphs">core</text>`;
  s += `<circle cx="${dot2}" cy="${ly}" r="8" fill="${t.softFill}" stroke="${t.softStroke}" stroke-width="1.5"/><text x="${workX}" y="${y}" font-family="${FONT.sans}" font-size="${fs}" fill="${t.muted}" textLength="${wWork}" lengthAdjust="spacingAndGlyphs">working knowledge</text>`;
  const H = y + 32;
  const label = aria(`stack-${layout}-${mode}`);
  return head(W, H, label) + `<defs>${surfaceDef('s', t)}</defs>\n` + card('s', t, 0, 0, W, H) + s + '\n</svg>\n';
}

// ---------- Contact buttons ----------
function button(name, mode) {
  const t = THEMES[mode], b = content.buttons[name];
  const primary = name === 'portfolio', H = 56;
  const fill = primary ? t.btnPrimaryFill : t.btnSecFill;
  const stroke = primary ? t.btnPrimaryStroke : t.btnSecStroke;
  const text = primary ? t.btnPrimaryText : t.btnSecText;
  const arrow = primary ? t.btnPrimaryText : t.btnArrow;
  const label = esc(content.aria[`contact-${name}-light`]);
  return head(b.w, H, label) +
    `<rect x="0.75" y="0.75" width="${b.w - 1.5}" height="${H - 1.5}" rx="${SHAPE.pill}" fill="${fill}" stroke="${stroke}" stroke-width="${SHAPE.border}"/>` +
    `<text x="28" y="36.64" font-family="${FONT.sans}" font-size="24" font-weight="600" fill="${text}" textLength="${b.tl}" lengthAdjust="spacingAndGlyphs">${esc(b.label)}</text>` +
    `<text x="${b.w - 24}" y="36.64" text-anchor="end" font-family="${FONT.sans}" font-size="24" font-weight="600" fill="${arrow}">↗</text>\n</svg>\n`;
}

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
for (const m of ['light', 'dark']) {
  for (const l of ['desktop', 'mobile']) {
    out(`impact-${l}-${m}.svg`, impact(l, m));
    out(`stack-${l}-${m}.svg`, stack(l, m));
  }
  for (const b of ['portfolio', 'linkedin', 'email']) out(`contact-${b}-${m}.svg`, button(b, m));
}
console.log('assets regenerated');
