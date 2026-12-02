export const tokens = { color: { bg: '#0f1217', surface: '#1a1f28', text: '#e6e9ef', muted: '#8b93a3', primary: '#3b82f6', danger: '#ef4444', success: '#22c55e' }, space: [0, 4, 8, 12, 16, 24, 32], radius: 8 };
export const cssVars = (t = tokens) => ':host,:root{' + Object.entries(t.color).map(([k, v]) => `--ds-${k}:${v};`).join('') + `--ds-radius:${t.radius}px;}`;
// WCAG contrast ratio, used by tests to keep the palette accessible.
const lum = hex => { const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(c => c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
