import { UNIT_LABELS } from '../../../data/equipment.js';
import { bodyMap, muscleHeat } from '../components/body-map.js';
import { exerciseInfo } from '../exercises.js';
import { dayOf, estimateMinutes, nextDay } from '../plan.js';
import { state, ui } from '../state.js';
import { formatSetCount, startOfWeek, suggest } from '../stats.js';
import { escapeHtml, formatNumber, now } from '../utils.js';

export function startView() {
  const d = (ui.pickedDay && dayOf(ui.pickedDay)) || nextDay();
  if (!d)
    return `<section class="v"><div class="w"><h1>Kein Trainingstag</h1><p>Leg unter „Plan“ einen Trainingstag an.</p></div></section>`;
  const m = startOfWeek(now()),
    wk = state.logs.filter((l) => l.t >= +m),
    days = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
  const wn = new Set(wk.map((l) => new Date(l.t).toDateString()));
  return `<div class="field" data-c="${d.c}"><div class="w">
   <div class="sp top"><span>Gym-Logbuch</span><span>${wk.length} von ${state.plan.freq} diese Woche</span></div>
   <div class="week">${days
     .map((n, i) => {
       const x = new Date(m);
       x.setDate(m.getDate() + i);
       const s = x.toDateString();
       return `<span class="${wn.has(s) ? 'd' : ''} ${s === new Date().toDateString() ? 't' : ''}">${n}<i>${x.getDate()}</i></span>`;
     })
     .join('')}</div>
   <div class="hero"><div><h1>${escapeHtml(d.name)}</h1><p>${d.ex.length} Übungen<br>${formatSetCount(d.ex.reduce((a, e) => a + e.sets, 0))}<br>ca. ${estimateMinutes(d)} Min.</p></div>${bodyMap(muscleHeat(d.ex.map((e) => e.name)), 'Trainierte Muskeln')}</div>
   <button class="btn" data-act="go" data-id="${d.id}">${state.run ? 'Laufendes Training fortsetzen' : 'Training starten'}</button></div></div>
  <section class="v" style="padding-top:18px"><div class="w">
   <div class="bar" role="group" aria-label="Trainingstag wählen">${state.plan.days.map((x) => `<button data-c="${x.c}" data-act="pick" data-id="${x.id}" aria-pressed="${x === d}">${escapeHtml(x.name)}</button>`).join('')}</div>
   <ul class="list" style="margin-top:10px">${d.ex
     .map((e) => {
       const g = suggest(e),
         k = exerciseInfo(e.name).k;
       return `<li><button data-act="detail" data-n="${escapeHtml(e.name)}"><span><b>${escapeHtml(e.name)}</b><span class="mute s">${e.sets} × ${e.lo}–${e.hi} ${UNIT_LABELS[k][1]}</span></span><span class="e n">${g.w ? (k === 'a' ? '−' : k === 'b' || k === 't' ? '+' : '') + formatNumber(g.w) + (k === 'c' ? ' km' : ' kg') : ''}</span></button></li>`;
     })
     .join('')}</ul>
   <div class="row" style="margin-top:18px"><button class="btn l" data-act="editday" data-id="${d.id}">Tag bearbeiten</button><button class="btn l" data-act="empty">Freies Training</button></div>
  </div></section>`;
}
