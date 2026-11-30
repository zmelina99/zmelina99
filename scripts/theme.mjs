// Shared theme for every generated asset. Tokens come from the portfolio's
// app/globals.css (zmelina99/portfolio): --uw-* ink/sea-glass palette, the
// teal scale (--teal-300 … --teal-700), coral accent, Playfair Display for
// display figures and Inter for everything else.
//
// GitHub serves README SVGs with `default-src 'none'; style-src 'unsafe-inline'`,
// so web fonts and data: fonts are blocked. Only installed system fonts render,
// hence the fallback stacks below and textLength on all small text.

export const FONT = {
  // Playfair-like, lining numerals (Georgia is skipped: its figures are old-style).
  serif: `'Playfair Display', 'Iowan Old Style', 'Palatino Linotype', Palatino, 'Times New Roman', Times, serif`,
  sans: `Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif`,
};

// Shared geometry, identical across impact, stack and buttons.
export const SHAPE = { radius: 16, border: 1.5, pill: 28 };

export const THEMES = {
  light: {
    surfaceTop: '#F1FAF8', surfaceBottom: '#E2F2EF', // pale sea-glass
    border: '#A5CBC8',
    ink: '#0A2C35',          // --uw-ink
    body: '#23474E',         // --uw-body
    muted: '#3D6469',        // --uw-muted
    metric: '#0A4E54',       // .uw-metric
    accent: '#00787A',       // --teal-600
    coral: '#A8472A',        // coral-500 darkened for AA on sea-glass
    coreFill: '#00787A', coreText: '#FFFFFF', coreStroke: '#00787A',
    softFill: '#F8FDFC', softStroke: '#8FBDBA', softText: '#23474E',
    btnPrimaryFill: '#00787A', btnPrimaryText: '#FFFFFF', btnPrimaryStroke: '#005E5F',
    btnSecFill: '#F1FAF8', btnSecText: '#0A2C35', btnSecStroke: '#6FA3A3', btnArrow: '#00787A',
  },
  dark: {
    surfaceTop: '#14303F', surfaceBottom: '#0C1B27', // deep ocean
    border: '#2A6B72',
    ink: '#F4EFE3',         // --deep-ivory
    body: '#D3E3E4',
    muted: '#9FBDBF',
    metric: '#4DCCCC',      // --teal-300
    accent: '#4DCCCC',
    coral: '#F8A58E',       // --coral-400
    coreFill: '#4DCCCC', coreText: '#002A2A', coreStroke: '#4DCCCC',
    softFill: '#10283A', softStroke: '#2F7F86', softText: '#D3E3E4',
    btnPrimaryFill: '#4DCCCC', btnPrimaryText: '#002A2A', btnPrimaryStroke: '#80DADA',
    btnSecFill: '#0F2330', btnSecText: '#F4EFE3', btnSecStroke: '#3A8F95', btnArrow: '#4DCCCC',
  },
};

export const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const n = (x) => +x.toFixed(2);
