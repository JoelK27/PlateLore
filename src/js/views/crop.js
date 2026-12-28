/* Ausschnitt des eigenen Bildes: in der Vorschau verschieben, mit zwei Fingern oder Regler vergrößern */
import { save, state } from '../state.js';
import { cleanTheme } from '../theme.js';
import { themeImage } from '../theme-image.js';
import { $ } from '../utils.js';

export const MAX_ZOOM = 3;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* Bildbreite im Rahmen, dieselbe Rechnung wie .oi .im in themes.css */
function measure(box, z) {
  const W = box.clientWidth,
    H = box.clientHeight,
    r = themeImage().ratio,
    whole = Math.min(W, H * r),
    full = Math.max(W, H * r),
    w = (whole + (full - whole) * Math.min(z, 1)) * Math.max(z, 1);
  return { W, H, w, h: w / r, whole, full };
}

/* Alle Darstellungen des Bildes gleichzeitig nachführen, ohne neu zu zeichnen */
function show() {
  const t = state.theme;
  document.querySelectorAll('.oi').forEach((o) => {
    for (const k of ['x', 'y', 'z']) o.style.setProperty('--' + k, t[k]);
    o.classList.toggle('whole', t.z < 1);
  });
  if ($('tz')) $('tz').value = t.z;
}

function move(box, dx, dy) {
  const t = state.theme,
    m = measure(box, t.z),
    shift = (v, d, room) => (Math.abs(room) < 1 ? v : +clamp(v + d / room, 0, 1).toFixed(4));
  t.x = shift(t.x, dx, m.W - m.w);
  t.y = shift(t.y, dy, m.H - m.h);
  show();
}

/* Punkt (px, py) bleibt beim Vergrößern an seinem Platz */
function zoom(box, z, px = box.clientWidth / 2, py = box.clientHeight / 2) {
  const t = state.theme,
    a = measure(box, t.z);
  t.z = +clamp(z, 0, MAX_ZOOM).toFixed(3);
  const b = measure(box, t.z),
    place = (v, p, frame, from, to) => {
      const room = frame - to;
      if (Math.abs(room) < 1) return v;
      return +clamp((p - ((p - (frame - from) * v) / from) * to) / room, 0, 1).toFixed(4);
    };
  t.x = place(t.x, px, a.W, a.w, b.w);
  t.y = place(t.y, py, a.H, a.h, b.h);
  show();
}

export function cropPreset(z) {
  Object.assign(state.theme, { x: 0.5, y: 0.5, z });
  show();
  save();
}

const fingers = new Map();
let box = null;
const spread = () => {
  const [a, b] = [...fingers.values()],
    r = box.getBoundingClientRect();
  return {
    d: Math.hypot(a.x - b.x, a.y - b.y) || 1,
    x: (a.x + b.x) / 2 - r.left,
    y: (a.y + b.y) / 2 - r.top,
  };
};

document.addEventListener('pointerdown', (e) => {
  const c = e.target.closest('.crop');
  if (!c || fingers.size > 1) return;
  if (c !== box) fingers.clear();
  box = c;
  state.theme = cleanTheme(state.theme);
  fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  c.setPointerCapture(e.pointerId);
});
document.addEventListener('pointermove', (e) => {
  const f = fingers.get(e.pointerId);
  if (!f) return;
  const before = fingers.size === 2 ? spread() : null,
    dx = e.clientX - f.x,
    dy = e.clientY - f.y;
  f.x = e.clientX;
  f.y = e.clientY;
  if (!before) return move(box, dx, dy);
  const now = spread(),
    m = measure(box, state.theme.z),
    size = (m.w * now.d) / before.d;
  move(box, now.x - before.x, now.y - before.y);
  zoom(box, size >= m.full ? size / m.full : (size - m.whole) / (m.full - m.whole || Infinity), now.x, now.y);
});
const release = (e) => {
  if (fingers.delete(e.pointerId)) save();
};
document.addEventListener('pointerup', release);
document.addEventListener('pointercancel', release);

document.addEventListener('input', (e) => {
  if (e.target.id !== 'tz') return;
  state.theme = cleanTheme(state.theme);
  zoom(document.querySelector('.crop'), +e.target.value);
  save();
});
document.addEventListener('keydown', (e) => {
  const d = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[e.key];
  if (!d || !e.target.matches('.crop')) return;
  e.preventDefault();
  state.theme = cleanTheme(state.theme);
  move(e.target, ...d);
  save();
});
