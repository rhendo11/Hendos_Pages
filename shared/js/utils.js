/* ════════════════════════════════════════════════════════════
   Hendo's Pages — Shared Utilities
   shared/js/utils.js
   ════════════════════════════════════════════════════════════ */

/* ── localStorage helper ── */
const Store = {
  get(key, fallback = null) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  },
  remove(key) { localStorage.removeItem(key); }
};

/* ── Theming ── */
const THEME_PALETTES = {
  midnight: { accent:'#7c3aed', light:'#a78bfa', lighter:'#c4b5fd', orb1:'#7c3aed', orb2:'#2563eb', orb3:'#0ea5e9', bg:'#06060f' },
  eclipse:  { accent:'#e11d48', light:'#fb7185', lighter:'#fda4af', orb1:'#e11d48', orb2:'#9f1239', orb3:'#f97316', bg:'#0f0608' },
  forest:   { accent:'#059669', light:'#34d399', lighter:'#6ee7b7', orb1:'#059669', orb2:'#065f46', orb3:'#0891b2', bg:'#040f07' },
  ocean:    { accent:'#0891b2', light:'#22d3ee', lighter:'#67e8f9', orb1:'#0891b2', orb2:'#1d4ed8', orb3:'#6366f1', bg:'#04080f' },
  ember:    { accent:'#d97706', light:'#fbbf24', lighter:'#fde68a', orb1:'#d97706', orb2:'#b45309', orb3:'#ef4444', bg:'#0f0a04' },
};

const Theme = {
  STORAGE_KEY: 'hendos-theme',

  getAuto() {
    const h = new Date().getHours();
    if (h >= 6  && h < 11) return 'ember';
    if (h >= 11 && h < 17) return 'ocean';
    if (h >= 17 && h < 21) return 'midnight';
    return 'eclipse';
  },

  get() {
    return localStorage.getItem(this.STORAGE_KEY) || 'auto';
  },

  set(name) {
    localStorage.setItem(this.STORAGE_KEY, name);
    this.apply(name);
  },

  apply(name) {
    const root = document.documentElement;
    if (name === 'auto') name = this.getAuto();

    if (name.startsWith('#')) {
      this.applyCustom(name);
      return;
    }

    root.setAttribute('data-theme', name);
    root.style.removeProperty('--accent');
    root.style.removeProperty('--accent-light');
    root.style.removeProperty('--accent-lighter');
    root.style.removeProperty('--orb-1-color');
    root.style.removeProperty('--orb-2-color');
    root.style.removeProperty('--orb-3-color');
    root.style.removeProperty('--bg');
    root.style.removeProperty('--accent-glow');
    root.style.removeProperty('--accent-border');
  },

  applyCustom(hex) {
    const root = document.documentElement;
    root.setAttribute('data-theme', 'custom');
    const p = this.generatePalette(hex);
    root.style.setProperty('--accent',         p.accent);
    root.style.setProperty('--accent-light',   p.light);
    root.style.setProperty('--accent-lighter', p.lighter);
    root.style.setProperty('--orb-1-color',    p.orb1);
    root.style.setProperty('--orb-2-color',    p.orb2);
    root.style.setProperty('--orb-3-color',    p.orb3);
    root.style.setProperty('--bg',             p.bg);
    root.style.setProperty('--accent-glow',    this._rgba(hex, 0.35));
    root.style.setProperty('--accent-border',  this._rgba(hex, 0.5));
  },

  generatePalette(hex) {
    const [h, s, l] = this._hexToHsl(hex);
    return {
      accent:  hex,
      light:   this._hslToHex(h, s, Math.min(l + 22, 88)),
      lighter: this._hslToHex(h, s, Math.min(l + 38, 92)),
      orb1:    hex,
      orb2:    this._hslToHex((h + 30) % 360, s, l),
      orb3:    this._hslToHex((h + 60) % 360, s, l),
      bg:      this._hslToHex(h, Math.max(s - 10, 10), 3),
    };
  },

  _rgba(hex, a) {
    const [r,g,b] = this._hexToRgb(hex);
    return `rgba(${r},${g},${b},${a})`;
  },

  _hexToRgb(hex) {
    const n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  },

  _hexToHsl(hex) {
    let [r,g,b] = this._hexToRgb(hex).map(x => x/255);
    const max = Math.max(r,g,b), min = Math.min(r,g,b);
    let h, s, l = (max+min)/2;
    if (max === min) { h = s = 0; }
    else {
      const d = max - min;
      s = l > 0.5 ? d/(2-max-min) : d/(max+min);
      switch(max) {
        case r: h = ((g-b)/d + (g<b?6:0))/6; break;
        case g: h = ((b-r)/d + 2)/6; break;
        default: h = ((r-g)/d + 4)/6;
      }
    }
    return [Math.round(h*360), Math.round(s*100), Math.round(l*100)];
  },

  _hslToHex(h, s, l) {
    s /= 100; l /= 100;
    const a = s * Math.min(l, 1-l);
    const f = n => {
      const k = (n + h/30) % 12;
      return Math.round(255*(l - a*Math.max(-1, Math.min(k-3, 9-k, 1))));
    };
    return '#' + [f(0),f(8),f(4)].map(x => x.toString(16).padStart(2,'0')).join('');
  }
};

/* ── General utilities ── */
function debounce(fn, ms) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
}

function formatDate(date, opts = {}) {
  return new Intl.DateTimeFormat('en-US', opts).format(date);
}

function escapeHtml(str) {
  return str
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;');
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}
