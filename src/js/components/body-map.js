import { BODY_BACK, BODY_FRONT } from '../../../data/muscle-shapes.js';
import { exerciseInfo } from '../exercises.js';
import { escapeHtml } from '../utils.js';

export function bodyMap(h, lab) {
  const half = (P) =>
    P.map(
      ([m, d]) =>
        `<path d="${d}" fill="var(--m0)"/>` +
        (m && h[m]
          ? `<path d="${d}" fill="var(--m1)" opacity="${Math.max(0.25, Math.min(1, h[m])).toFixed(2)}"/>`
          : ''),
    ).join('');
  const fig = (x, P) =>
    `<g transform="translate(${x})"><ellipse cy="12" rx="7.5" ry="9.5" fill="var(--m0)"/><g>${half(P)}</g><g transform="scale(-1,1)">${half(P)}</g></g>`;
  return `<svg class="body" viewBox="0 0 148 207" role="img" aria-label="${escapeHtml(lab)}">${fig(36, BODY_FRONT)}${fig(112, BODY_BACK)}</svg>`;
}

export function muscleHeat(names) {
  const h = {};
  for (const n of names) {
    const x = exerciseInfo(n);
    x.m2.forEach((m) => (h[m] = Math.max(h[m] || 0, 0.45)));
    x.m1.forEach((m) => (h[m] = 1));
  }
  return h;
}
