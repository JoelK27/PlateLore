import { UNIT_LABELS } from '../../../data/equipment.js';
import { MUS } from '../../../data/exercises.js';
import { bodyMap } from '../components/body-map.js';
import { iconButton } from '../components/icons.js';
import { exerciseInfo } from '../exercises.js';
import { openSheet } from '../render.js';
import { state, ui } from '../state.js';
import { countSets, formatSetCount, logMinutes, logVolume, startOfWeek, workingSets } from '../stats.js';
import { escapeHtml, formatDate, formatNumber, now } from '../utils.js';

export function progressView() {
  const d = new Date();
  d.setDate(1);
  d.setMonth(d.getMonth() + ui.calendarMonth);
  const y = d.getFullYear(),
    m = d.getMonth(),
    off = (d.getDay() + 6) % 7,
    len = new Date(y, m + 1, 0).getDate();
  const by = {};
  for (const l of state.logs) {
    const q = new Date(l.t);
    if (q.getFullYear() === y && q.getMonth() === m) by[q.getDate()] = by[q.getDate()] || l;
  }
  const nT = state.logs.filter((l) => {
      const q = new Date(l.t);
      return q.getFullYear() === y && q.getMonth() === m;
    }),
    td = new Date();
  const wk = state.logs.filter((l) => l.t > now() - 7 * 864e5),
    ms = {};
  for (const l of wk)
    for (const e of l.ex) {
      const x = exerciseInfo(e.name),
        n = workingSets(e).length;
      x.m1.forEach((q) => (ms[q] = (ms[q] || 0) + n));
      x.m2.forEach((q) => (ms[q] = (ms[q] || 0) + n / 2));
    }
  delete ms.cardio;
  const mx = Math.max(1, ...Object.values(ms)),
    heat = {};
  for (const q in ms) heat[q] = ms[q] / mx;
  const ws = [];
  for (let i = 7; i >= 0; i--) {
    const a = startOfWeek(now());
    a.setDate(a.getDate() - 7 * i);
    const z = new Date(a);
    z.setDate(z.getDate() + 7);
    ws.push({ a, v: state.logs.filter((l) => l.t >= +a && l.t < +z).reduce((s, l) => s + logVolume(l), 0) });
  }
  const vm = Math.max(1, ...ws.map((q) => q.v));
  return `<section class="v"><div class="w"><h1>Fortschritt</h1>
  <div class="sp">${iconButton('back', 'cal', 'Voriger Monat', 'data-d="-1"')}<b>${d.toLocaleDateString('de-AT', { month: 'long', year: 'numeric' })}, ${nT.length} ${nT.length === 1 ? 'Training' : 'Trainings'}</b>${ui.calendarMonth < 0 ? iconButton('nx', 'cal', 'Nächster Monat', 'data-d="1"') : '<span class="ic"></span>'}</div>
  <div class="cal">${['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map((q) => `<span>${q}</span>`).join('')}${'<i></i>'.repeat(off)}${Array.from(
    { length: len },
    (_, i) => {
      const l = by[i + 1],
        t = ui.calendarMonth === 0 && td.getDate() === i + 1 ? 't' : '';
      return l
        ? `<button class="${t}" data-c="${l.c}" data-act="log" data-id="${l.id}" aria-label="${i + 1}., ${escapeHtml(l.name)}">${i + 1}</button>`
        : `<i class="${t}">${i + 1}</i>`;
    },
  ).join('')}</div>
  <h2>Sätze pro Muskel, letzte 7 Tage</h2><div class="mm">${bodyMap(heat, 'Belastung je Muskel')}<div>${
    Object.keys(ms).length
      ? Object.entries(ms)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 8)
          .map(
            ([q, n]) =>
              `<div class="hb"><span>${MUS[q]}</span><u><i style="width:${(n / mx) * 100}%"></i></u><b class="n">${formatNumber(n)}</b></div>`,
          )
          .join('') + '<p class="mute s" style="margin-top:8px">Unterstützende Muskeln zählen halb.</p>'
      : '<p class="mute">Nach dem nächsten Training färbt sich hier, was du trainiert hast.</p>'
  }</div></div>
  ${state.logs.length ? `<h2>Bewegtes Gewicht pro Woche</h2><div class="vb">${ws.map((q) => `<div><span class="n">${q.v ? formatNumber(Math.round(q.v / 100) / 10) + ' t' : ''}</span><i style="height:${(q.v / vm) * 100}px"></i><span class="mute n">${q.a.getDate()}.${q.a.getMonth() + 1}.</span></div>`).join('')}</div>` : ''}
  <h2>Trainings</h2>${
    state.logs.length
      ? `<ul class="list">${state.logs
          .slice(0, 60)
          .map(
            (l) =>
              `<li><button data-act="log" data-id="${l.id}"><span class="dot" data-c="${l.c}"></span><span style="flex:1"><b>${escapeHtml(l.name)}</b><span class="mute s">${logMinutes(l)} Min. · ${formatSetCount(countSets(l))} · ${formatNumber(Math.round(logVolume(l)))} kg</span></span><span class="s">${formatDate(l.t)}</span></button></li>`,
          )
          .join('')}</ul>`
      : '<p class="mute">Noch kein Training eingetragen.</p>'
  }</div></section>`;
}

export function openLog(id) {
  openSheet(() => {
    const l = state.logs.find((x) => x.id === id);
    if (!l) return { t: '', h: '<p>Nicht mehr vorhanden.</p>' };
    return {
      t: 'Training',
      h: `<h1>${escapeHtml(l.name)}</h1><p class="mute">${formatDate(l.t)}, ${logMinutes(l)} Min., ${formatSetCount(countSets(l))}, ${formatNumber(Math.round(logVolume(l)))} kg</p>${l.ex
        .map((e, i) => {
          const k = exerciseInfo(e.name).k;
          return `<h2 style="font-size:19px">${escapeHtml(e.name)}</h2>${e.sets.map((s, j) => `<div class="st q" style="grid-template-columns:44px 1fr auto 1fr auto"><span class="mute" style="text-align:center">${s.k || j + 1}</span><input class="n" data-log="${l.id}" data-i="${i}" data-j="${j}" data-f="w" inputmode="decimal" value="${formatNumber(s.w).replace(/\s/g, '')}" aria-label="${UNIT_LABELS[k][0]}"><span class="s">${UNIT_LABELS[k][0]}</span><input class="n" data-log="${l.id}" data-i="${i}" data-j="${j}" data-f="r" inputmode="numeric" value="${s.r}" aria-label="${UNIT_LABELS[k][1]}"><span class="s">${UNIT_LABELS[k][1]}</span></div>`).join('')}`;
        })
        .join('')}
  <div class="row" style="margin-top:24px"><button class="btn" data-act="again" data-id="${l.id}">Nochmal trainieren</button><button class="btn l" data-act="dellog" data-id="${l.id}">Löschen</button></div>`,
    };
  });
}
