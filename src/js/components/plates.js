import { DISCS } from '../../../data/equipment.js';
import { state } from '../state.js';
import { formatNumber } from '../utils.js';

export function plates(w) {
  const b = state.set.bar;
  let s = Math.round(((w - b) / 2) * 100) / 100;
  if (w == null || s < 0) return '';
  if (s === 0) return `<div class="pl"><b>Nur die Stange (${formatNumber(b)} kg)</b></div>`;
  const o = [];
  for (const p of DISCS)
    while (s >= p[0] - 0.001) {
      o.push(p);
      s -= p[0];
    }
  return `<div class="pl"><div class="disc">${o.map((p) => `<i style="height:${p[2]}px;width:${p[3]}px;background:${p[1]}"></i>`).join('')}</div><span>Pro Seite: <b>${o.map((p) => formatNumber(p[0])).join(' + ')} kg</b>${s > 0.01 ? ` (Rest ${formatNumber(s)})` : ''}</span></div>`;
}
