import { UNIT_LABELS } from '../../../data/equipment.js';
import { backupDue, logsSinceBackup } from '../backup.js';
import { bodyMap, muscleHeat } from '../components/body-map.js';
import { ICON_PATHS } from '../components/icons.js';
import { exerciseInfo } from '../exercises.js';
import { dayOf, estimateMinutes, nextDay } from '../plan.js';
import { state, ui } from '../state.js';
import { formatSetCount, startOfWeek, suggest } from '../stats.js';
import { openSheet } from '../render.js';
import { shortChoices, shortenDay } from '../short-workout.js';
import { groupOf } from '../supersets.js';
import { activeTheme, sceneHtml } from '../theme.js';
import { activeHero } from './hero.js';
import { escapeHtml, formatNumber, now } from '../utils.js';

export function startView() {
  const d = (ui.pickedDay && dayOf(ui.pickedDay)) || nextDay();
  if (!d)
    return `<section class="v"><div class="w"><h1>Kein Trainingstag</h1><p>Leg unter „Plan“ einen Trainingstag an.</p></div></section>`;
  const m = startOfWeek(now()),
    wk = state.logs.filter((l) => l.t >= +m),
    days = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
  const wn = new Set(wk.map((l) => new Date(l.t).toDateString()));
  const scene = sceneHtml();
  return `<div class="field${scene ? ' has' : ''}" data-c="${d.c}">${scene ? (activeHero() ? `<button class="scene" data-act="hero" aria-label="${activeHero().n} ansehen">${scene}</button>` : `<div class="scene${activeTheme().tall ? ' tall' : ''}">${scene}</div>`) : ''}<div class="w">
   <div class="sp top"><button class="pal" data-act="design" aria-label="Design ändern"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON_PATHS.palette}"/></svg>PlateLore</button><span>${wk.length} von ${state.plan.freq} diese Woche</span></div>
   <div class="week">${days
     .map((n, i) => {
       const x = new Date(m);
       x.setDate(m.getDate() + i);
       const s = x.toDateString();
       return `<span class="${wn.has(s) ? 'd' : ''} ${s === new Date().toDateString() ? 't' : ''}">${n}<i>${x.getDate()}</i></span>`;
     })
     .join('')}</div>
   <div class="hero"><div><h1>${escapeHtml(d.name)}</h1><p>${d.ex.length} Übungen<br>${formatSetCount(d.ex.reduce((a, e) => a + e.sets, 0))}<br>ca. ${estimateMinutes(d)} Min.</p></div>${bodyMap(muscleHeat(d.ex.map((e) => e.name)), 'Trainierte Muskeln')}</div>
   <button class="btn" data-act="go" data-id="${d.id}">${state.run ? 'Laufendes Training fortsetzen' : 'Training starten'}</button>${!state.run && shortChoices(d).length ? `<button class="short" data-act="short" data-id="${d.id}">Wenig Zeit? Kurzversion</button>` : ''}</div></div>
  <section class="v" style="padding-top:18px"><div class="w">${backupDue() && !state.run ? `<div class="rem"><b>Zeit für ein Backup</b><p>${logsSinceBackup()} Trainings sind nur auf diesem Handy gespeichert.</p><div class="row"><button class="btn" data-act="exp">Jetzt sichern</button><button class="btn l" data-act="explater">Später</button></div></div>` : ''}
   <div class="bar" role="group" aria-label="Trainingstag wählen">${state.plan.days.map((x) => `<button data-c="${x.c}" data-act="pick" data-id="${x.id}" aria-pressed="${x === d}">${escapeHtml(x.name)}</button>`).join('')}</div>
   <ul class="list" data-c="${d.c}" style="margin-top:10px">${d.ex
     .map((e, i) => {
       const ss = groupOf(d.ex, i),
         g = suggest(e),
         k = exerciseInfo(e.name).k;
       return `<li class="${ss.length > 1 ? 'ss' + (i === ss[0] ? ' first' : '') + (i === ss[ss.length - 1] ? ' last' : '') : ''}"><button data-act="detail" data-n="${escapeHtml(e.name)}"><span><b>${escapeHtml(e.name)}</b><span class="mute s">${ss.length > 1 ? 'Supersatz · ' : ''}${e.sets} × ${e.lo}–${e.hi} ${UNIT_LABELS[k][1]}</span></span><span class="e n">${g.w ? (k === 'a' ? '−' : k === 'b' || k === 't' ? '+' : '') + formatNumber(g.w) + (k === 'c' ? ' km' : ' kg') : ''}</span></button></li>`;
     })
     .join('')}</ul>
   <div class="row" style="margin-top:18px"><button class="btn l" data-act="editday" data-id="${d.id}">Tag bearbeiten</button><button class="btn l" data-act="empty">Freies Training</button></div>
  </div></section>`;
}

export function openShort(id) {
  openSheet(() => {
    const d = dayOf(id);
    if (!d) return { t: '', h: '' };
    const choices = shortChoices(d),
      m = choices.includes(ui.shortMinutes) ? ui.shortMinutes : choices[choices.length - 1],
      s = shortenDay(d, m);
    return {
      t: 'Kurzversion',
      h: `<div data-c="${d.c}"><h1>${escapeHtml(d.name)}, kurz</h1>
      <div class="seg" role="group" aria-label="Verfügbare Zeit">${choices.map((n) => `<button data-act="shortmin" data-m="${n}" aria-pressed="${n === m}">${n} Min.</button>`).join('')}</div>
      <p class="mute" style="margin:14px 0 6px">Ungefähr ${s.minutes} Minuten, mit den wichtigsten Übungen zuerst ausgewählt.</p>
      <ul class="list">${s.ex
        .map((e, i) => {
          const g = groupOf(s.ex, i),
            full = d.ex.find((x) => x.id === e.id).sets;
          return `<li class="${g.length > 1 ? 'ss' + (i === g[0] ? ' first' : '') + (i === g[g.length - 1] ? ' last' : '') : ''}"><div class="r"><b>${escapeHtml(e.name)}</b><span class="e">${formatSetCount(e.sets)}${e.sets < full ? `<span class="mute s" style="display:block;font-weight:500">statt ${full}</span>` : ''}</span></div></li>`;
        })
        .join('')}</ul>
      ${s.dropped.length ? `<p class="mute s" style="margin-top:14px">Heute nicht dabei: ${s.dropped.map(escapeHtml).join(', ')}</p>` : ''}
      <button class="btn" style="width:100%;margin-top:22px;min-height:62px;font-size:19px;background:var(--f);color:var(--on)" data-act="shortgo" data-id="${id}" data-m="${m}">Kurzversion starten</button></div>`,
    };
  });
}
