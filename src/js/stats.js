/* Verlauf auswerten und nächstes Gewicht vorschlagen */
import { exerciseInfo } from './exercises.js';
import { state } from './state.js';
import { formatNumber } from './utils.js';

export const workingSets = (e) => e.sets.filter((s) => s.k !== 'W');

export function exerciseHistory(name) {
  const o = [];
  for (const l of state.logs)
    for (const e of l.ex)
      if (e.name === name && workingSets(e).length) o.push({ t: l.t, sets: workingSets(e), all: e.sets, l });
  return o;
}

export const estimateOneRepMax = (s) => (s.r > 0 ? (s.r === 1 ? s.w : s.w * (1 + s.r / 30)) : 0);

export const topWeight = (L, k) => (k === 'a' ? Math.min : Math.max)(...L.map((s) => s.w || 0));

export function formatSet(s, k) {
  if (k === 'w') return `${formatNumber(s.w)} × ${s.r}`;
  if (k === 'a') return s.w ? `−${formatNumber(s.w)} × ${s.r}` : `${s.r} Wdh.`;
  if (k === 'b') return s.w ? `+${formatNumber(s.w)} × ${s.r}` : `${s.r} Wdh.`;
  if (k === 't') return `${s.r} s` + (s.w ? ` +${formatNumber(s.w)}` : '');
  return (s.w ? formatNumber(s.w) + ' km · ' : '') + s.r + ' Min.';
}

export function suggest(ex) {
  const k = exerciseInfo(ex.name).k,
    h = exerciseHistory(ex.name),
    u = k === 't' ? 'Sek.' : 'Wdh.',
    inc = k === 't' ? 5 : 1;
  if (k === 'c')
    return h.length
      ? { w: h[0].sets[0].w, r: h[0].sets[0].r, note: `Letztes Mal: ${formatSet(h[0].sets[0], k)}` }
      : { w: 0, r: ex.lo, note: 'Strecke ist optional, Minuten genügen.' };
  if (!h.length)
    return {
      w: k === 'w' || k === 'a' ? null : 0,
      r: ex.lo,
      note:
        k === 'w'
          ? `Erstes Mal: Nimm ein Gewicht, mit dem du ${ex.lo}–${ex.hi} Wdh. sauber schaffst und noch 1–2 übrig hättest.`
          : k === 'a'
            ? `Erstes Mal: Stell so viel Unterstützung ein, dass ${ex.lo}–${ex.hi} Wdh. sauber gehen.`
            : `Erstes Mal: Ziel sind ${ex.lo}–${ex.hi} ${u}`,
    };
  const L = h[0].sets,
    w = topWeight(L, k),
    top = L.filter((s) => (s.w || 0) === w),
    mn = Math.min(...top.map((s) => s.r));
  if (top.length >= ex.sets && mn >= ex.hi) {
    if (k === 'w')
      return {
        w: w + ex.step,
        r: ex.lo,
        note: `${formatNumber(ex.step)} kg mehr: Letztes Mal hast du alle Sätze mit ${ex.hi} Wdh. geschafft.`,
      };
    if (k === 'a')
      return w > 0
        ? {
            w: Math.max(0, w - ex.step),
            r: ex.lo,
            note: `${formatNumber(Math.min(w, ex.step))} kg weniger Unterstützung: Letztes Mal ging alles mit ${ex.hi} Wdh.`,
          }
        : { w: 0, r: mn + 1, note: 'Du brauchst keine Unterstützung mehr. Zeit für die freie Variante.' };
    if (w > 0)
      return {
        w: w + ex.step,
        r: ex.lo,
        note: `${formatNumber(ex.step)} kg mehr Zusatzgewicht: Letztes Mal ging alles mit ${ex.hi} ${u}`,
      };
    return {
      w: 0,
      r: mn + inc,
      note: `Ziel ${mn + inc} ${u} Du bist über dem Bereich, Zusatzgewicht wäre auch möglich.`,
    };
  }
  if (mn < ex.lo) {
    const p = h[1] && h[1].sets,
      pw = p && topWeight(p, k);
    if (p && pw === w && w > 0 && Math.min(...p.filter((s) => (s.w || 0) === w).map((s) => s.r)) < ex.lo)
      return {
        w:
          k === 'a'
            ? w + ex.step
            : Math.max(0, Math.min(w - ex.step, Math.round((w * 0.9) / ex.step) * ex.step)),
        r: ex.lo,
        note: `Zweimal unter ${ex.lo} ${u} Heute etwas leichter und sauber neu aufbauen.`,
      };
    return { w, r: ex.lo, note: `Gleiches Gewicht, Ziel ${ex.lo} ${u} in jedem Satz.` };
  }
  const r = Math.min(ex.hi, mn + inc);
  return {
    w,
    r,
    note: `${w || k === 'w' ? 'Gleiches Gewicht, ' : ''}Ziel ${r} ${u} (letztes Mal mindestens ${mn}).${k === 'w' ? ` Ab ${ex.sets} × ${ex.hi} geht das Gewicht rauf.` : ''}`,
  };
}

export const startOfWeek = (t) => {
  const d = new Date(t);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return d;
};

export const logVolume = (l) =>
  l.ex.reduce(
    (a, e) => a + (exerciseInfo(e.name).k === 'w' ? workingSets(e).reduce((b, s) => b + s.w * s.r, 0) : 0),
    0,
  );

export const countSets = (l) => l.ex.reduce((a, e) => a + workingSets(e).length, 0);

export const logMinutes = (l) => Math.max(1, Math.round((l.end - l.t) / 6e4));

export const formatSetCount = (n) => n + (n === 1 ? ' Satz' : ' Sätze');
