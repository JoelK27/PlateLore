/* Aktives Design ermitteln, Farben prüfen und als CSS einsetzen */
import { formOf } from '../../data/heroes.js';
import { BASES, FONTS, THEMES } from '../../data/themes.js';
import { SCENE_IDS, sceneSvg } from './components/scenes.js';
import { state } from './state.js';
import { $ } from './utils.js';

const IMAGE_KEY = 'platelore.image';
const DAYS = ['push', 'pull', 'legs', 'full'];
const HEX = /^#[0-9a-f]{6}$/i;

/* ---------- Eigenes Bild: bleibt nur auf diesem Gerät ---------- */
export const themeImage = () => {
  try {
    const v = localStorage.getItem(IMAGE_KEY) || '';
    return /^data:image\/jpeg;base64,[\w+/=]+$/.test(v) ? v : '';
  } catch (e) {
    return '';
  }
};

export function removeThemeImage() {
  try {
    localStorage.removeItem(IMAGE_KEY);
  } catch (e) {}
}

export function storeThemeImage(file) {
  return new Promise((resolve, reject) => {
    const img = new Image(),
      url = URL.createObjectURL(file);
    img.onerror = reject;
    img.onload = () => {
      const scale = Math.min(1, 1100 / Math.max(img.width, img.height)),
        c = document.createElement('canvas');
      c.width = Math.round(img.width * scale);
      c.height = Math.round(img.height * scale);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      try {
        localStorage.setItem(IMAGE_KEY, c.toDataURL('image/jpeg', 0.78));
        resolve();
      } catch (e) {
        reject(e);
      }
    };
    img.src = url;
  });
}

/* ---------- Design zusammenstellen ---------- */
/* Eigenes Design kann aus einem Backup kommen: nur bekannte Werte übernehmen */
export function cleanTheme(t) {
  t = t && typeof t === 'object' ? t : {};
  const c = {};
  for (const k of DAYS) c[k] = t.c && HEX.test(t.c[k]) ? t.c[k] : THEMES.classic.c[k];
  return {
    c,
    mode: ['auto', 'light', 'dark'].includes(t.mode) ? t.mode : 'auto',
    font: Object.hasOwn(FONTS, t.font) ? t.font : 'archivo',
    scene: t.scene === 'image' || SCENE_IDS.includes(t.scene) ? t.scene : '',
    pos: ['top', 'center', 'bottom'].includes(t.pos) ? t.pos : 'center',
  };
}

export const themeId = () =>
  state.set.skin === 'own' || Object.hasOwn(THEMES, state.set.skin) ? state.set.skin : 'classic';

export const activeTheme = () => (themeId() === 'own' ? cleanTheme(state.theme) : THEMES[themeId()]);

/* Eigenes Design beginnt als Kopie des gerade aktiven */
export function ensureOwnTheme() {
  if (!state.theme) state.theme = cleanTheme(activeTheme());
  state.set.skin = 'own';
}

export function sceneHtml(t = activeTheme()) {
  if (t.scene !== 'image') return sceneSvg(t.scene, formOf(state.logs.length));
  const src = themeImage();
  return src ? `<img src="${src}" alt="" style="object-position:center ${t.pos}">` : '';
}

/* ---------- Farben: Text bleibt immer lesbar ---------- */
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lum = (h) => {
  const [r, g, b] = rgb(h).map((v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
const blend = (a, b, p) =>
  '#' +
  rgb(a)
    .map((v, i) =>
      Math.round(v + (rgb(b)[i] - v) * p)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('');
export const textOn = (f) => (contrast(f, '#ffffff') >= 4.5 ? '#ffffff' : '#111215');
/* Tagesfarbe so weit aufhellen oder abdunkeln, dass sie als Schrift lesbar ist */
function readable(f, bg) {
  const to = lum(bg) > 0.18 ? '#000000' : '#ffffff';
  for (let p = 0; p <= 1; p += 0.05) if (contrast(blend(f, to, p), bg) >= 4.6) return blend(f, to, p);
  return to;
}

export function themeCss(t) {
  const L = (t.mode === 'light' && t.base) || BASES.light,
    D = (t.mode === 'dark' && t.base) || BASES.dark,
    pair = (a, b) => (t.mode === 'auto' ? `light-dark(${a},${b})` : t.mode === 'light' ? a : b);
  const root = Object.keys(L).map((k) => `--${k}:${pair(L[k], D[k])}`);
  const f = FONTS[t.font];
  root.push(`--disp:'${f.f}'`, `--ds:${f.s}`);
  /* „auto“ überlässt Hell/Dunkel dem Gerät */
  if (t.mode !== 'auto') root.push(`color-scheme:${t.mode}`);
  return (
    `:root:root:root{${root.join(';')}}` +
    DAYS.map((k) => {
      const c = t.c[k];
      return `${k === 'push' ? '[data-c]' : `[data-c='${k}']`}{--f:${c};--on:${textOn(c)};--t:${pair(readable(c, L.bg), readable(c, D.bg))}}`;
    }).join('')
  );
}

let applied = '';
export function applyTheme() {
  const id = themeId(),
    t = activeTheme(),
    key = id + JSON.stringify(t);
  if (key === applied) return;
  applied = key;
  document.documentElement.dataset.skin = id;
  $('skin').textContent = id === 'classic' ? '' : themeCss(t);
  document.querySelector('meta[name=theme-color]').content = t.c.push;
}

/* ---------- Ausruf beim Abhaken ---------- */
let shout = 0;
export function impact() {
  const t = activeTheme(),
    source = t.fx ? t : Object.values(THEMES).find((x) => t.scene && x.scene === t.scene);
  if (!state.set.fx || !source || !source.fx) return;
  const word = source.fx[shout++ % source.fx.length],
    pts = Array.from({ length: 28 }, (_, i) => {
      const a = (i / 28) * Math.PI * 2,
        r = i % 2 ? 66 : 92 + ((i * 7) % 5) * 4;
      return `${(120 + Math.cos(a) * r * 1.1).toFixed(0)},${(110 + Math.sin(a) * r * 0.8).toFixed(0)}`;
    }).join(' '),
    o = $('fx');
  o.dataset.c = state.run ? state.run.c : 'push';
  o.innerHTML = `<div><svg viewBox="0 0 240 220" aria-hidden="true"><polygon points="${pts}"/></svg><b style="zoom:${word.length > 8 ? 0.72 : 1}">${word}</b></div>`;
}
