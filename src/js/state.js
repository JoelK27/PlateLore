/* Gespeicherter Zustand (localStorage) und Zustand der Oberfläche */
import { GOALS } from '../../data/plans.js';
import { toast } from './components/toast.js';
import { createPlan } from './plan.js';
import { now, uid } from './utils.js';

export const STORAGE_KEY = 'gym.v1';

export const readStorage = () => {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch (e) {
    return null;
  }
};

export const writeStorage = (v) => {
  try {
    localStorage.setItem(STORAGE_KEY, v);
    return true;
  } catch (e) {
    return false;
  }
};

export let state;

export const guessColor = (n) =>
  /push|ober/i.test(n) ? 'push' : /pull/i.test(n) ? 'pull' : /bein|unter/i.test(n) ? 'legs' : 'full';

export const cleanId = (x) => String(x || uid()).replace(/\W/g, '');

export function normalizeState(d) {
  d = d && typeof d === 'object' ? d : {};
  const o = {
    v: 2,
    plan: d.plan,
    old: d.old || null,
    logs: Array.isArray(d.logs) ? d.logs : [],
    run: d.run || null,
    custom: Array.isArray(d.custom) ? d.custom : [],
    notes: d.notes || {},
    backup: d.backup && d.backup.t >= 0 ? d.backup : { t: 0 },
    set: { snd: true, vib: true, wl: true, bar: 20, skin: 'classic', fx: true, ...(d.set || {}) },
    theme: d.theme && typeof d.theme === 'object' ? d.theme : null,
  };
  if (d.v !== 2) {
    if (d.run && d.run.ex) {
      const ex = d.run.ex.filter((e) => e.done && e.done.length).map((e) => ({ name: e.name, sets: e.done }));
      if (ex.length)
        o.logs.unshift({ id: uid(), t: d.run.start, end: now(), day: d.run.day, name: d.run.name, ex });
    }
    o.run = null;
    o.old = d.plan ? { ...d.plan, tpl: 'alt', freq: Math.max(1, d.plan.n || 3) } : null;
    o.plan = createPlan('ppl', GOALS[d.plan && d.plan.goal] ? d.plan.goal : 'hyp', 5);
  }
  const C = ['push', 'pull', 'legs', 'full'],
    fix = (x) => {
      x.id = cleanId(x.id);
      x.c = C.includes(x.c) ? x.c : guessColor(x.name || '');
    };
  for (const p of [o.plan, o.old])
    if (p)
      p.days.forEach((x) => {
        fix(x);
        x.ex.forEach((e) => (e.id = cleanId(e.id)));
      });
  o.logs.forEach((l) => {
    fix(l);
    l.day = cleanId(l.day);
  });
  return o;
}

export function setState(next) {
  state = next;
}

export function loadState() {
  let raw = null;
  try {
    raw = JSON.parse(readStorage());
  } catch (e) {}
  setState(normalizeState(raw));
}

export const save = () => {
  if (!writeStorage(JSON.stringify(state))) toast('Speichern nicht möglich. Bitte Backup kopieren.');
};

/* Zustand der Oberfläche, wird nicht gespeichert */
export const ui = {
  tab: 'start',
  pickedDay: null,
  runOpen: true,
  sheets: [],
  calendarMonth: 0,
  fullscreen: false,
  lastTap: 0,
  filter: { q: '', g: '', e: '' },
  metric: 'w',
  libraryAction: 'detail',
  libraryPattern: '',
  planDraft: null,
  shortMinutes: 30,
};
