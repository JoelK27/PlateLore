/* Was passiert bei data-act="…" */
import { EQ, MUS } from '../../data/exercises.js';
import { copyBackup, openRestore, postponeBackup, restoreBackup, saveBackupFile } from './backup.js';
import { toast } from './components/toast.js';
import { keepScreenOn, unlockAudio } from './device.js';
import { exerciseInfo } from './exercises.js';
import { createPlan, createPlanExercise, dayOf } from './plan.js';
import { closeSheet, openSheet, render, renderKeepScroll } from './render.js';
import { save, state, ui } from './state.js';
import { shortenDay } from './short-workout.js';
import { workingSets } from './stats.js';
import { groupOf, isLinked, moveUp, snapshot, tidyGroups, toggleLink } from './supersets.js';
import { cleanTheme, ensureOwnTheme } from './theme.js';
import { removeThemeImage } from './theme-image.js';
import { $, escapeHtml, now, uid } from './utils.js';
import { openExercise, openPicker, refreshLibrary } from './views/library.js';
import { cropPreset } from './views/crop.js';
import { openDesign } from './views/design.js';
import { openHero } from './views/hero.js';
import { openDay } from './views/plan.js';
import { openLog } from './views/progress.js';
import { openShort } from './views/start.js';
import {
  activeSetIndex,
  createRunExercise,
  finishWorkout,
  isFinished,
  renderDock,
  renderFullscreen,
  startWorkout,
  tick,
  toggleSet,
} from './views/workout.js';

export const actions = {
  tab(b) {
    ui.tab = b.dataset.v;
    ui.sheets = [];
    if (ui.tab === 'start') ui.runOpen = !state.run || ui.runOpen;
    if (ui.tab === 'lib') Object.assign(ui.filter, { q: '', g: '', e: '' });
    render();
    scrollTo(0, 0);
  },
  resume() {
    ui.tab = 'start';
    ui.runOpen = true;
    ui.sheets = [];
    render();
  },
  min() {
    ui.runOpen = false;
    render();
    scrollTo(0, 0);
  },
  pick(b) {
    ui.pickedDay = b.dataset.id;
    const y = scrollY;
    render();
    scrollTo(0, y);
  },
  go(b) {
    if (state.run) {
      ui.runOpen = true;
      render();
      return;
    }
    startWorkout(dayOf(b.dataset.id));
  },
  short(b) {
    openShort(b.dataset.id);
  },
  shortmin(b) {
    ui.shortMinutes = +b.dataset.m;
    render();
  },
  shortgo(b) {
    const d = dayOf(b.dataset.id);
    ui.sheets = [];
    startWorkout({ ...d, name: d.name + ' kurz', ex: shortenDay(d, +b.dataset.m).ex });
  },
  empty() {
    if (state.run) {
      toast('Beende zuerst das laufende Training');
      return;
    }
    startWorkout({ id: 'frei', name: 'Freies Training', c: 'full', ex: [] });
  },
  cur(b) {
    state.run.cur = +b.dataset.i;
    save();
    render();
    const c = $('cur');
    if (c) scrollTo({ top: c.offsetTop - 90 });
  },
  check(b) {
    toggleSet(+b.dataset.j);
  },
  st(b) {
    const e = state.run.ex[state.run.cur],
      j = activeSetIndex();
    if (j < 0) return;
    setRowValue(e, j, b.dataset.f, Math.max(0, +((e.rows[j][b.dataset.f] || 0) + +b.dataset.d).toFixed(2)));
    save();
    const y = scrollY;
    render();
    scrollTo(0, y);
    const f = document.querySelector(
      (ui.fullscreen ? '#focus ' : '#cur ') + `[data-act=st][data-f=${b.dataset.f}][data-d="${b.dataset.d}"]`,
    );
    if (f) f.focus({ preventScroll: true });
  },
  kind(b) {
    const r = state.run.ex[state.run.cur].rows[+b.dataset.j];
    r.k = { '': 'W', W: 'D', D: '' }[r.k];
    save();
    render();
    toast({ '': 'Arbeitssatz', W: 'Aufwärmsatz, zählt nicht zur Statistik', D: 'Dropsatz' }[r.k]);
  },
  addset() {
    const e = state.run.ex[state.run.cur],
      l = e.rows[e.rows.length - 1];
    e.rows.push({ w: l ? l.w : null, r: l ? l.r : e.lo, k: '', ok: false });
    save();
    render();
  },
  delset() {
    const e = state.run.ex[state.run.cur],
      r = e.rows.pop();
    save();
    render();
    toast('Satz entfernt', () => e.rows.push(r));
  },
  rt(b) {
    const R = state.run;
    R.end = Math.max(now(), R.end + b.dataset.d * 1e3);
    R.rest = Math.max(R.rest, (R.end - now()) / 1e3);
    save();
    tick();
  },
  rs() {
    state.run.end = 0;
    save();
    renderDock();
    renderFullscreen();
  },
  focus() {
    ui.fullscreen = true;
    unlockAudio();
    render();
  },
  unfocus() {
    ui.fullscreen = false;
    render();
  },
  ftap() {
    if (now() - ui.lastTap < 700) return;
    ui.lastTap = now();
    if (state.run.end) {
      actions.rs();
      return;
    }
    const a = activeSetIndex();
    if (a >= 0) toggleSet(a);
    else {
      ui.fullscreen = false;
      finishWorkout();
    }
  },
  finish() {
    finishWorkout();
  },
  undofin() {
    const R = ui.sheets[0] && ui.sheets[0].run;
    if (R) {
      state.logs.shift();
      state.run = R;
      ui.runOpen = true;
      ui.sheets = [];
      save();
      render();
      keepScreenOn();
    }
  },
  cancel() {
    const R = state.run;
    state.run = null;
    save();
    render();
    toast('Training verworfen', () => {
      state.run = R;
      ui.runOpen = true;
      ui.tab = 'start';
    });
  },
  addex() {
    openPicker('Übung hinzufügen', (n) => {
      const R = state.run;
      R.ex.push(createRunExercise(createPlanExercise(n, state.plan.goal || 'hyp')));
      if (isFinished(R.ex[R.cur]) || !R.ex[R.cur].rows.some((r) => !r.ok)) R.cur = R.ex.length - 1;
    });
  },
  swap(b) {
    const i = +b.dataset.i,
      e = state.run.ex[i];
    if (e.rows.some((r) => r.ok)) {
      toast('Hier sind schon Sätze abgehakt. Füge die Alternative als neue Übung hinzu.');
      return;
    }
    openPicker(
      'Tauschen, nur heute',
      (n) => {
        state.run.ex[i] = createRunExercise({
          ...createPlanExercise(n, state.plan.goal || 'hyp'),
          sets: e.sets,
          ...(e.g ? { g: e.g } : {}),
        });
      },
      exerciseInfo(e.name).pat,
    );
  },
  menu(b) {
    const i = +b.dataset.i;
    openSheet(() => {
      const e = state.run && state.run.ex[i];
      if (!e) return { t: '', h: '' };
      const q = (a, t) =>
        `<li><button data-act="${a}" data-i="${i}" data-n="${escapeHtml(e.name)}"><b>${t}</b></button></li>`;
      const R = state.run,
        nx = R.ex[i + 1],
        linkItem =
          (nx && !isLinked(R.ex, i) ? q('mlink', `Supersatz mit ${escapeHtml(nx.name)}`) : '') +
          (groupOf(R.ex, i).length > 1 ? q('munlink', 'Supersatz auflösen') : '');
      return {
        t: 'Übung',
        h: `<h1>${escapeHtml(e.name)}</h1><ul class="list">${exerciseInfo(e.name).k === 'w' ? q('warm', 'Aufwärmsätze berechnen') : ''}${q('detail', 'Verlauf und Notiz')}${q('mswap', 'Übung tauschen')}${linkItem}${i ? q('mup', groupOf(R.ex, i).length > 1 && groupOf(R.ex, i)[0] === i ? 'Supersatz nach oben schieben' : 'Nach oben schieben') : ''}${q('mrm', 'Aus diesem Training entfernen')}</ul>`,
      };
    });
  },
  mswap(b) {
    ui.sheets.pop();
    actions.swap(b);
  },
  mup(b) {
    const R = state.run,
      i = +b.dataset.i;
    const cur = R.ex[R.cur];
    moveUp(R.ex, i);
    R.cur = R.ex.indexOf(cur);
    save();
    closeSheet();
  },
  mlink(b) {
    toggleLink(state.run.ex, +b.dataset.i);
    save();
    closeSheet();
    toast('Supersatz verbunden');
  },
  munlink(b) {
    const L = state.run.ex,
      undo = snapshot(L);
    groupOf(L, +b.dataset.i).forEach((n) => delete L[n].g);
    save();
    closeSheet();
    toast('Supersatz aufgelöst', undo);
  },
  mrm(b) {
    const R = state.run,
      i = +b.dataset.i,
      oc = R.cur,
      undo = snapshot(R.ex),
      e = R.ex.splice(i, 1)[0];
    tidyGroups(R.ex);
    if (R.cur > i || R.cur >= R.ex.length) R.cur = Math.max(0, R.cur - 1);
    save();
    closeSheet();
    toast(e.name + ' entfernt', () => {
      undo();
      R.cur = oc;
    });
  },
  warm(b) {
    const e = state.run.ex[+b.dataset.i],
      r = e.rows.find((r) => r.k !== 'W' && !r.ok),
      L = exerciseInfo(e.name).e === 'L';
    if (!r || !r.w) {
      toast('Stell zuerst das Arbeitsgewicht ein');
      return;
    }
    if (e.rows.some((r) => r.k === 'W')) {
      toast('Aufwärmsätze sind schon drin');
      return;
    }
    const st = L ? 2.5 : e.step,
      seen = new Set(),
      W = [];
    for (const [p, n] of [
      [0.5, 8],
      [0.7, 5],
      [0.85, 3],
    ]) {
      const w = Math.max(L ? state.set.bar : 0, Math.round((r.w * p) / st) * st);
      if (w < r.w && w > 0 && !seen.has(w)) {
        seen.add(w);
        W.push({ w, r: n, k: 'W', ok: false });
      }
    }
    if (!W.length) {
      toast('Das Gewicht ist so leicht, dass kein Aufwärmsatz nötig ist');
      return;
    }
    e.rows.splice(e.rows.indexOf(r), 0, ...W);
    state.run.cur = +b.dataset.i;
    save();
    closeSheet();
  },
  detail(b) {
    openExercise(b.dataset.n);
  },
  close() {
    closeSheet();
  },
  lg(b) {
    ui.filter.g = b.dataset.g;
    markPressed(b);
    refreshLibrary();
  },
  le(b) {
    ui.filter.e = b.dataset.e;
    markPressed(b);
    refreshLibrary();
  },
  choose(b) {
    const f = openPicker.fn;
    ui.sheets.pop();
    f(b.dataset.n);
    save();
    render();
  },
  met(b) {
    ui.metric = b.dataset.m;
    render();
  },
  toplan(b) {
    const n = b.dataset.n;
    openSheet(() => ({
      t: 'Zu welchem Tag?',
      h: `<h1>${escapeHtml(n)}</h1><ul class="list">${state.plan.days.map((d) => `<li><button data-act="today" data-id="${d.id}" data-n="${escapeHtml(n)}"><span class="dot" data-c="${d.c}"></span><b style="flex:1">${escapeHtml(d.name)}</b><span class="mute s">${d.ex.length} Übungen</span></button></li>`).join('')}</ul>`,
    }));
  },
  today(b) {
    const d = dayOf(b.dataset.id),
      e = createPlanExercise(b.dataset.n, state.plan.goal || 'hyp');
    d.ex.push(e);
    save();
    closeSheet();
    toast(`Zu ${d.name} hinzugefügt`, () => {
      d.ex = d.ex.filter((x) => x !== e);
    });
  },
  newex() {
    openSheet(() => ({
      t: 'Eigene Übung',
      h: `<h1>Eigene Übung</h1><form id="nf"><input class="fi" id="nn" placeholder="Name" aria-label="Name" maxlength="50" required value="${escapeHtml(ui.filter.q)}"><h2>Hauptmuskel</h2><select class="fi" id="nm" aria-label="Hauptmuskel">${Object.entries(
        MUS,
      )
        .map(([k, v]) => `<option value="${k}">${v}</option>`)
        .join('')}</select><h2>Gerät</h2><select class="fi" id="ne" aria-label="Gerät">${Object.entries(EQ)
        .map(([k, v]) => `<option value="${k}">${v}</option>`)
        .join(
          '',
        )}</select><h2>Eingabe</h2><select class="fi" id="nk" aria-label="Art der Eingabe"><option value="w">Gewicht und Wiederholungen</option><option value="b">Wiederholungen, Zusatzgewicht optional</option><option value="t">Sekunden halten</option><option value="c">Minuten und Kilometer</option></select><button class="btn" style="margin-top:22px;width:100%">Übung speichern</button></form>`,
    }));
  },
  delcust(b) {
    const i = state.custom.findIndex((x) => x.n === b.dataset.n),
      x = state.custom.splice(i, 1)[0];
    save();
    closeSheet();
    toast(x.n + ' gelöscht', () => state.custom.splice(i, 0, x));
  },
  cal(b) {
    ui.calendarMonth = Math.min(0, ui.calendarMonth + +b.dataset.d);
    const y = scrollY;
    render();
    scrollTo(0, y);
  },
  log(b) {
    openLog(b.dataset.id);
  },
  dellog(b) {
    const i = state.logs.findIndex((l) => l.id === b.dataset.id),
      l = state.logs.splice(i, 1)[0];
    save();
    closeSheet();
    toast('Training gelöscht', () => state.logs.splice(i, 0, l));
  },
  again(b) {
    if (state.run) {
      toast('Beende zuerst das laufende Training');
      return;
    }
    const l = state.logs.find((l) => l.id === b.dataset.id),
      d = dayOf(l.day);
    ui.sheets = [];
    ui.tab = 'start';
    startWorkout({
      id: l.day,
      name: l.name,
      c: l.c,
      ex: l.ex.map((e) => ({
        ...((d && d.ex.find((x) => x.name === e.name)) || {
          ...createPlanExercise(e.name, state.plan.goal || 'hyp'),
          sets: Math.max(1, workingSets(e).length),
        }),
        g: e.g,
      })),
    });
  },
  editday(b) {
    openDay(b.dataset.id);
  },
  addday() {
    const d = { id: uid(), name: 'Neuer Tag', c: 'full', ex: [] };
    state.plan.days.push(d);
    save();
    openDay(d.id);
  },
  delday(b) {
    const P = state.plan,
      i = P.days.findIndex((d) => d.id === b.dataset.id),
      d = P.days.splice(i, 1)[0];
    save();
    closeSheet();
    toast(d.name + ' gelöscht', () => P.days.splice(i, 0, d));
  },
  dc(b) {
    dayOf(b.dataset.id).c = b.dataset.k;
    save();
    render();
  },
  elink(b) {
    toggleLink(dayOf(b.dataset.id).ex, +b.dataset.i);
    save();
    render();
  },
  eup(b) {
    moveUp(dayOf(b.dataset.id).ex, +b.dataset.i);
    save();
    render();
  },
  erm(b) {
    const L = dayOf(b.dataset.id).ex,
      undo = snapshot(L),
      e = L.splice(+b.dataset.i, 1)[0];
    tidyGroups(L);
    save();
    render();
    toast(e.name + ' entfernt', undo);
  },
  eswap(b) {
    const L = dayOf(b.dataset.id).ex,
      i = +b.dataset.i;
    openPicker(
      'Übung tauschen',
      (n) => {
        L[i] = {
          ...createPlanExercise(n, state.plan.goal || 'hyp'),
          sets: L[i].sets,
          ...(L[i].g ? { g: L[i].g } : {}),
        };
      },
      exerciseInfo(L[i].name).pat,
    );
  },
  eadd(b) {
    const d = dayOf(b.dataset.id);
    openPicker('Übung hinzufügen', (n) => d.ex.push(createPlanExercise(n, state.plan.goal || 'hyp')));
  },
  freq(b) {
    state.plan.freq = +b.dataset.k;
    if (ui.planDraft) ui.planDraft.freq = state.plan.freq;
    save();
    renderKeepScroll();
  },
  gt(b) {
    ui.planDraft.tpl = b.dataset.k;
    renderKeepScroll();
  },
  gg(b) {
    ui.planDraft.goal = b.dataset.k;
    renderKeepScroll();
  },
  gen() {
    const o = state.old,
      p = state.plan;
    state.old = p;
    state.plan = createPlan(ui.planDraft.tpl, ui.planDraft.goal, ui.planDraft.freq);
    ui.pickedDay = null;
    save();
    render();
    scrollTo(0, 0);
    toast('Neuer Plan, dein Verlauf bleibt', () => {
      state.plan = p;
      state.old = o;
    });
  },
  oldplan() {
    const p = state.plan;
    state.plan = state.old;
    state.old = p;
    ui.planDraft = null;
    ui.pickedDay = null;
    save();
    render();
    scrollTo(0, 0);
    toast('Voriger Plan ist wieder aktiv');
  },
  hero() {
    openHero();
  },
  design() {
    openDesign();
  },
  skin(b) {
    state.set.skin = b.dataset.k;
    save();
    render();
  },
  ownstart() {
    ensureOwnTheme();
    save();
    render();
    $('own').scrollIntoView({ block: 'start' });
  },
  own(b) {
    state.theme = cleanTheme({ ...state.theme, [b.dataset.f]: b.dataset.k });
    save();
    render();
  },
  crop(b) {
    cropPreset(+b.dataset.z);
  },
  noimage() {
    removeThemeImage();
    if (state.theme.scene === 'image') state.theme.scene = '';
    save();
    render();
  },
  exp() {
    saveBackupFile();
  },
  expcopy() {
    copyBackup();
  },
  explater() {
    postponeBackup();
    renderKeepScroll();
  },
  imp() {
    openRestore();
  },
  doimp() {
    restoreBackup($('ib').value);
  },
};

export const markPressed = (b) =>
  b.parentElement.querySelectorAll('button').forEach((q) => q.setAttribute('aria-pressed', q === b));

/* Gewicht gilt auch für die folgenden offenen Sätze, solange sie denselben Wert hatten */
export function setRowValue(e, j, f, v) {
  const o = e.rows[j][f],
    k = e.rows[j].k;
  e.rows.forEach((r, i) => {
    if (i === j || (i > j && f === 'w' && !r.ok && r.k === k && r.w === o)) r[f] = v;
  });
}
