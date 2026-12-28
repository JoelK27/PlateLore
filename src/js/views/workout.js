import { UNIT_LABELS } from '../../../data/equipment.js';
import { EQ } from '../../../data/exercises.js';
import { bodyMap, muscleHeat } from '../components/body-map.js';
import { CHECK_ICON, iconButton } from '../components/icons.js';
import { plates } from '../components/plates.js';
import { toast } from '../components/toast.js';
import { keepScreenOn, lock, playBeep, unlockAudio } from '../device.js';
import { exerciseInfo } from '../exercises.js';
import { render } from '../render.js';
import { save, state, ui } from '../state.js';
import {
  countSets,
  estimateOneRepMax,
  exerciseHistory,
  formatSet,
  formatSetCount,
  logMinutes,
  logVolume,
  suggest,
  workingSets,
} from '../stats.js';
import { groupOf, groupRest, groupRound, nextInGroup, tidyGroups } from '../supersets.js';
import { impact, sceneHtml } from '../theme.js';
import { activeHero } from './hero.js';
import { formOf } from '../../../data/heroes.js';
import { $, escapeHtml, formatDate, formatNumber, formatTime, now, uid } from '../utils.js';

export function createRunExercise(e) {
  const g = suggest(e);
  return {
    ...e,
    note: g.note,
    rows: Array.from({ length: e.sets }, () => ({ w: g.w, r: g.r, k: '', ok: false })),
  };
}

export function startWorkout(d) {
  unlockAudio();
  state.run = {
    day: d.id,
    name: d.name,
    c: d.c,
    start: now(),
    cur: 0,
    end: 0,
    rest: 0,
    ex: tidyGroups(d.ex.map(createRunExercise)),
  };
  ui.runOpen = true;
  ui.pickedDay = null;
  save();
  render();
  scrollTo(0, 0);
  keepScreenOn();
}

export const isFinished = (e) => e.rows.length > 0 && e.rows.every((r) => r.ok);

export const activeSetIndex = () => {
  const e = state.run.ex[state.run.cur];
  return e ? e.rows.findIndex((r) => !r.ok) : -1;
};

export function stepper(e, j) {
  const r = e.rows[j],
    k = exerciseInfo(e.name).k,
    rs = k === 't' ? 5 : 1,
    ws = k === 'c' ? 0.5 : e.step;
  const b = (f, l, v, st) =>
    `<div class="stp"><small>${l}</small><span class="x n">${v == null ? '–' : formatNumber(v)}</span><div><button data-act="st" data-f="${f}" data-d="${-st}" aria-label="${l} weniger">−${formatNumber(st)}</button><button data-act="st" data-f="${f}" data-d="${st}" aria-label="${l} mehr">+${formatNumber(st)}</button></div></div>`;
  return `<div class="big">${b('w', UNIT_LABELS[k][0], r.w, ws)}${b('r', UNIT_LABELS[k][1], r.r, rs)}</div>${exerciseInfo(e.name).e === 'L' ? plates(r.w) : ''}`;
}

export function workoutExercise(e, i) {
  const R = state.run,
    x = exerciseInfo(e.name),
    k = x.k,
    on = i === R.cur,
    dn = e.rows.filter((r) => r.ok).length,
    a = on ? activeSetIndex() : -1,
    G = groupOf(R.ex, i),
    ss = G.length > 1;
  const head = `<div class="sp"><button class="nm" data-act="${on ? 'detail' : 'cur'}" data-i="${i}" data-n="${escapeHtml(e.name)}"><b>${escapeHtml(e.name)}</b><span class="mute s">${
    on
      ? `${EQ[x.e]} · ${e.lo}–${e.hi} ${UNIT_LABELS[k][1]}${ss ? '' : ` · ${e.rest} s Pause`}`
      : isFinished(e)
        ? e.rows
            .filter((r) => r.k !== 'W')
            .map((r) => formatSet(r, k))
            .join(', ')
        : `${dn} von ${formatSetCount(e.rows.length)}`
  }</span></button>${on ? iconButton('swap', 'swap', 'Übung tauschen', `data-i="${i}"`) : ''}${iconButton('more', 'menu', 'Mehr zu dieser Übung', `data-i="${i}"`)}</div>`;
  const round = ss && groupRound(R.ex, G),
    label =
      ss && i === G[0]
        ? `<p class="ssl">Supersatz, Runde ${round[0]} von ${round[1]}<span>${groupRest(R.ex, G)} s Pause nach jeder Runde</span></p>`
        : '',
    cls = ss ? ` ss${i === G[0] ? ' first' : ''}${i === G[G.length - 1] ? ' last' : ''}` : '';
  if (!on) return `<article class="ex${isFinished(e) ? ' ok' : ''}${cls}">${label}${head}</article>`;
  const h = exerciseHistory(e.name)[0],
    pw = h ? h.sets : [];
  let wi = -1;
  return `<article class="ex on${cls}" id="cur">${label}${head}${state.notes[e.name] ? `<p class="nt">${escapeHtml(state.notes[e.name])}</p>` : ''}<p class="hint">${escapeHtml(e.note)}</p>
  <div class="st h"><span>Satz</span><span>Letztes Mal</span><span>${UNIT_LABELS[k][0]}</span><span>${UNIT_LABELS[k][1]}</span><span></span></div>
  ${e.rows
    .map((r, j) => {
      if (r.k !== 'W') wi++;
      const p = r.k === 'W' ? null : pw[wi];
      return `<div class="st q ${r.ok ? 'dn' : ''}"><button class="no ${r.k}" data-act="kind" data-j="${j}" aria-label="Satzart ändern: ${r.k === 'W' ? 'Aufwärmsatz' : r.k === 'D' ? 'Dropsatz' : 'Arbeitssatz'}">${r.k || wi + 1}</button><span class="pv n">${p ? formatSet(p, k) : '–'}</span><input class="n" data-j="${j}" data-f="w" inputmode="decimal" value="${r.w == null ? '' : formatNumber(r.w).replace(/\s/g, '')}" placeholder="–" aria-label="${UNIT_LABELS[k][0]}, Zeile ${j + 1}"><input class="n" data-j="${j}" data-f="r" inputmode="numeric" value="${r.r}" aria-label="${UNIT_LABELS[k][1]}, Zeile ${j + 1}"><button class="ck" data-act="check" data-j="${j}" aria-pressed="${r.ok}" aria-label="Zeile ${j + 1} abhaken">${CHECK_ICON}</button></div>${j === a ? stepper(e, j) : ''}`;
    })
    .join('')}
  <div class="row" style="padding:8px 0 18px"><button class="btn l" data-act="addset">Satz dazu</button>${e.rows.length > 1 && !e.rows[e.rows.length - 1].ok ? '<button class="btn l" data-act="delset">Letzten Satz weg</button>' : ''}</div></article>`;
}

export function workoutView() {
  const R = state.run,
    f = R.ex.filter(isFinished).length;
  return `<div data-c="${R.c}"><header class="rh"><div class="w"><div class="sp">${iconButton('dn', 'min', 'Training minimieren')}<div style="flex:1"><div class="x">${escapeHtml(R.name)}</div><div class="s n" id="el"></div></div>${iconButton('full', 'focus', 'Vollbild zum Tippen')}<button class="fin" data-act="finish">Beenden</button></div>
  <div class="pg" role="img" aria-label="${f} von ${R.ex.length} Übungen fertig">${R.ex.map((e) => `<i class="${isFinished(e) ? 'd' : ''}"></i>`).join('')}</div></div></header>
  <div class="w run">${R.ex.length ? R.ex.map(workoutExercise).join('') : '<p style="padding:28px 0 4px;font-size:18px">Noch keine Übung. Füge die erste hinzu.</p>'}
  <div class="row" style="padding:18px 0"><button class="btn l" data-act="addex">Übung hinzufügen</button><button class="btn l" data-act="cancel">Training verwerfen</button></div></div>
  <div class="dk"><div class="w" id="dock"></div></div></div>`;
}

export function renderDock() {
  const R = state.run,
    o = $('dock');
  if (!R || !o) return;
  const e = R.ex[R.cur],
    a = activeSetIndex();
  if (R.end) {
    o.innerHTML = `<div class="sp"><div><div class="s" style="font-weight:700">Pause</div><div class="clk n" id="clk"></div></div><div class="row" style="flex-wrap:nowrap"><button class="sm" data-act="rt" data-d="-15">−15</button><button class="sm" data-act="rt" data-d="15">+15</button><button class="sm" data-act="rs" style="background:var(--on);color:var(--f)">Weiter</button></div></div><div class="tb"><i id="tb"></i></div>`;
  } else if (a >= 0) {
    const r = e.rows[a],
      k = exerciseInfo(e.name).k;
    o.innerHTML = `<button class="go" data-act="check" data-j="${a}">Satz fertig<small>${r.w == null ? 'Erst Gewicht einstellen' : escapeHtml(e.name) + ', ' + formatSet(r, k)}</small></button>`;
  } else
    o.innerHTML = R.ex.length
      ? `<button class="go" data-act="finish">Training abschließen</button>`
      : `<button class="go" data-act="addex">Übung hinzufügen</button>`;
  tick();
}

export function renderFullscreen() {
  const o = $('focus'),
    R = state.run;
  o.hidden = !(ui.fullscreen && R);
  if (o.hidden) return;
  const e = R.ex[R.cur],
    a = activeSetIndex();
  o.dataset.c = R.c;
  const r = a >= 0 && e.rows[a],
    k = e && exerciseInfo(e.name).k;
  o.innerHTML = `<div class="sp"><b>${escapeHtml(R.name)}</b>${iconButton('x', 'unfocus', 'Vollbild schließen')}</div><button class="tap" data-act="ftap">${R.end ? `<b>Pause</b><span class="x n" id="fclk"></span><span>Tippen, um die Pause zu beenden<br>Danach: ${a >= 0 ? escapeHtml(e.name) : 'Training abschließen'}</span>` : r ? `${groupOf(R.ex, R.cur).length > 1 ? '<span>Supersatz</span>' : ''}<b>${escapeHtml(e.name)}</b><span class="x n" style="${formatSet(r, k).length > 7 ? 'font-size:clamp(50px,16vw,130px)' : ''}">${r.w == null ? '–' : formatSet(r, k)}</span><span>${r.k === 'W' ? 'Aufwärmsatz' : 'Satz ' + e.rows.slice(0, a + 1).filter((q) => q.k !== 'W').length + ' von ' + e.rows.filter((q) => q.k !== 'W').length}<br>Irgendwo tippen, wenn der Satz fertig ist</span>` : '<b>Alles geschafft</b><span>Tippen, um das Training abzuschließen</span>'}</button><div class="row" style="justify-content:center">${
    r && !R.end
      ? [
          ['r', -1],
          ['r', 1],
          ['w', -e.step],
          ['w', e.step],
        ]
          .map(
            ([f, d]) =>
              `<button class="btn" style="background:color-mix(in srgb,var(--on) 18%,transparent);color:inherit;padding:0 14px" data-act="st" data-f="${f}" data-d="${d}">${d > 0 ? '+' : '−'}${formatNumber(Math.abs(d))} ${f === 'r' ? UNIT_LABELS[k][1] : 'kg'}</button>`,
          )
          .join('')
      : ''
  }</div>`;
  tick();
}

export function tick() {
  const R = state.run;
  if (!R) return;
  const el = $('el');
  if (el) el.textContent = `${Math.floor((now() - R.start) / 6e4)} Min.`;
  const me = $('mel');
  if (me && el) me.textContent = el.textContent;
  if (!R.end) return;
  const l = Math.max(0, R.end - now()),
    s = Math.ceil(l / 1e3);
  for (const i of ['clk', 'fclk', 'mclk']) if ($(i)) $(i).textContent = formatTime(s);
  if ($('tb')) $('tb').style.width = Math.min(100, l / R.rest / 10) + '%';
  if (l <= 0) {
    if (now() - R.end < 8e3) playBeep();
    R.end = 0;
    save();
    renderDock();
    renderFullscreen();
    renderMiniBar();
  }
}

export function toggleSet(j) {
  unlockAudio();
  const R = state.run,
    e = R.ex[R.cur],
    r = e && e.rows[j];
  if (!r) return;
  if (r.ok) {
    r.ok = false;
    R.end = 0;
    save();
    render();
    return;
  }
  if (r.w == null) {
    ui.fullscreen = false;
    render();
    toast('Stell zuerst das Gewicht ein');
    const q = document.querySelector(`#cur input[data-j="${j}"][data-f=w]`);
    if (q) q.focus();
    return;
  }
  r.ok = true;
  impact();
  const from = R.cur,
    inGroup = groupOf(R.ex, R.cur).length > 1,
    next = inGroup && nextInGroup(R.ex, R.cur, r);
  if (next) R.cur = next.i;
  else if (isFinished(e)) {
    const n = R.ex.length;
    for (let s = 1; s < n; s++) {
      const i = (R.cur + s) % n;
      if (!isFinished(R.ex[i])) {
        R.cur = i;
        break;
      }
    }
  }
  const left = R.ex.some((x) => !isFinished(x));
  const rest = inGroup ? groupRest(R.ex, groupOf(R.ex, from)) : e.rest;
  if (left && rest > 0 && (!next || next.rest)) {
    R.rest = r.k === 'W' ? Math.min(60, rest) : rest;
    R.end = now() + R.rest * 1e3;
  } else R.end = 0;
  save();
  render();
  if (R.cur !== from) {
    const c = $('cur');
    if (c) scrollTo({ top: c.offsetTop - 90 });
  }
}

export function finishWorkout() {
  const R = state.run;
  if (!R) return;
  const ex = R.ex
    .map((e) => ({
      name: e.name,
      ...(e.g ? { g: e.g } : {}),
      sets: e.rows.filter((r) => r.ok).map(({ w, r, k }) => (k ? { w, r, k } : { w, r })),
    }))
    .filter((e) => e.sets.length);
  if (!ex.length) {
    toast('Noch kein Satz abgehakt. Zum Abbrechen „Training verwerfen“ wählen.');
    return;
  }
  const prs = [];
  for (const e of ex) {
    const k = exerciseInfo(e.name).k,
      h = exerciseHistory(e.name),
      L = workingSets(e);
    if (k === 'a' || k === 'c' || !h.length || !L.length) continue;
    const P = h.flatMap((x) => x.sets);
    const w = Math.max(...L.map((s) => s.w)),
      pw = Math.max(...P.map((s) => s.w)),
      x = Math.max(...L.map(estimateOneRepMax)),
      px = Math.max(...P.map(estimateOneRepMax));
    if (w > pw) prs.push([e.name, `${formatNumber(w)} kg, vorher ${formatNumber(pw)} kg`]);
    else if (k === 'w' && x > px + 0.01)
      prs.push([
        e.name,
        `Geschätztes 1RM ${formatNumber(Math.round(x * 2) / 2)} kg, vorher ${formatNumber(Math.round(px * 2) / 2)} kg`,
      ]);
    else if (
      k !== 'w' &&
      !w &&
      Math.max(...L.map((s) => s.r)) > Math.max(...P.filter((s) => !s.w).map((s) => s.r), 0)
    )
      prs.push([e.name, `${Math.max(...L.map((s) => s.r))} ${UNIT_LABELS[k][1]}`]);
  }
  const log = { id: uid(), t: R.start, end: now(), day: R.day, name: R.name, c: R.c, ex };
  state.logs.unshift(log);
  state.run = null;
  ui.fullscreen = false;
  try {
    lock && lock.release();
  } catch (e) {}
  save();
  const hero = activeHero(),
    form = formOf(state.logs.length),
    newForm = hero && form > formOf(state.logs.length - 1) ? hero.f[form] : '';
  ui.sheets = [
    () => ({
      t: 'Zusammenfassung',
      h: `<div class="field" data-c="${log.c}" style="margin-inline:-16px;padding:20px 16px"><div class="hero" style="margin:0"><div><h1 style="font-size:clamp(26px,8.6vw,64px);margin:0">Geschafft</h1><p>${escapeHtml(log.name)}, ${formatDate(log.t)}</p></div>${bodyMap(muscleHeat(ex.map((e) => e.name)), 'Trainierte Muskeln')}</div></div>
   <div class="kp" style="margin:22px 0"><div><b class="n">${logMinutes(log)}</b><span>Minuten</span></div><div><b class="n">${countSets(log)}</b><span>Arbeitssätze</span></div><div><b class="n">${formatNumber(Math.round(logVolume(log)))}</b><span>kg bewegt</span></div></div>
   ${newForm ? `<h2>Verwandlung!</h2><button class="hs" data-c="${log.c}" data-act="hero" aria-label="${hero.n} ansehen">${sceneHtml()}</button><p style="margin-top:10px">${hero.n} hat eine neue Form erreicht: „${newForm}“.</p>` : ''}
   ${prs.length ? `<h2>${prs.length === 1 ? 'Neue Bestleistung' : prs.length + ' neue Bestleistungen'}</h2>${prs.map((p) => `<div class="pr"><b>${escapeHtml(p[0])}</b><div>${p[1]}</div></div>`).join('')}` : ''}
   <div class="row" style="margin-top:22px"><button class="btn" data-act="close">Fertig</button><button class="btn l" data-act="undofin">Zurück ins Training</button></div>`,
    }),
  ];
  ui.sheets[0].run = R;
  ui.tab = 'start';
  render();
}

export function renderMiniBar() {
  const m = $('mini'),
    R = state.run;
  m.hidden = !(R && (!ui.runOpen || ui.tab !== 'start'));
  if (R && !m.hidden) {
    m.dataset.c = R.c;
    m.innerHTML = `<div class="w sp"><span>${escapeHtml(R.name)} läuft</span><span class="n">${R.end ? `Pause <span id="mclk"></span>` : 'Weiter'}</span></div>`;
  }
}
