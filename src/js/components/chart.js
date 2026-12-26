import { exerciseInfo } from '../exercises.js';
import { ui } from '../state.js';
import { estimateOneRepMax, exerciseHistory, topWeight } from '../stats.js';
import { $, formatDate, formatNumber } from '../utils.js';

export function drawChart() {
  const o = $('ch');
  if (!o) return;
  const n = o.dataset.n,
    k = exerciseInfo(n).k,
    h = exerciseHistory(n).slice(0, 30).reverse(),
    zero = k !== 'w' && h.every((q) => q.sets.every((s) => !s.w)),
    byR = zero || k === 't' || k === 'c';
  const v = h.map((q) =>
    byR
      ? Math.max(...q.sets.map((s) => s.r))
      : ui.metric === 'e' && k === 'w'
        ? Math.max(...q.sets.map(estimateOneRepMax))
        : topWeight(q.sets, k),
  );
  const W = o.clientWidth,
    H = 210,
    l = 46,
    b = 28,
    r = 10,
    t = 12;
  let a = Math.min(...v),
    z = Math.max(...v);
  const pd = (z - a) * 0.15 || 5;
  a = Math.max(0, a - pd);
  z += pd;
  const X = (i) => l + (i * (W - l - r)) / (v.length - 1),
    Y = (q) => t + (1 - (q - a) / (z - a)) * (H - t - b);
  o.innerHTML = `<svg width="${W}" height="${H}" role="img" aria-label="Entwicklung über ${v.length} Trainings" style="color:var(--ink)">${[
    0, 0.5, 1,
  ]
    .map((f) => {
      const q = a + (z - a) * (0.1 + 0.8 * f);
      return `<path d="M${l} ${Y(q)}H${W - r}" stroke="var(--line)"/><text x="${l - 8}" y="${Y(q) + 4}" text-anchor="end" font-size="13" fill="var(--mute)">${formatNumber(Math.round(q * 2) / 2)}</text>`;
    })
    .join(
      '',
    )}<polyline points="${v.map((q, i) => X(i) + ',' + Y(q)).join(' ')}" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round"/>${v.map((q, i) => `<circle cx="${X(i)}" cy="${Y(q)}" r="4.5" fill="currentColor"/>`).join('')}<text x="${l}" y="${H - 6}" font-size="13" fill="var(--mute)">${formatDate(h[0].t)}</text><text x="${W - r}" y="${H - 6}" text-anchor="end" font-size="13" fill="var(--mute)">${formatDate(h[h.length - 1].t)}</text></svg>`;
}
