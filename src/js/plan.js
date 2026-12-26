/* Trainingspläne erzeugen und abfragen */
import { GOALS, PLAN_DAYS, PLAN_TEMPLATES, WEIGHT_STEPS } from '../../data/plans.js';
import { exerciseInfo } from './exercises.js';
import { state } from './state.js';
import { uid } from './utils.js';

export function createPlanExercise(name, goal) {
  const x = exerciseInfo(name),
    g = GOALS[goal][x.comp ? 'c' : 'i'];
  let r = [...g];
  if (x.k === 't') r = [3, 30, 60, 60];
  if (x.k === 'c') r = [1, 20, 30, 0];
  return { id: uid(), name, sets: r[0], lo: r[1], hi: r[2], rest: r[3], step: WEIGHT_STEPS[x.e] };
}

export const createPlan = (tpl, goal, freq) => ({
  tpl,
  goal,
  freq,
  days: PLAN_TEMPLATES[tpl].d.map((k) => ({
    id: uid(),
    name: PLAN_DAYS[k][0],
    c: PLAN_DAYS[k][1],
    ex: PLAN_DAYS[k][2].map((n) => createPlanExercise(n, goal)),
  })),
});

export const estimateMinutes = (d) =>
  Math.round(
    d.ex.reduce((a, e) => a + (exerciseInfo(e.name).k === 'c' ? e.lo * 60 : e.sets * (45 + e.rest)), 0) /
      60 /
      5,
  ) * 5;

export const nextDay = () => {
  const P = state.plan.days,
    l = state.logs.find((l) => P.some((d) => d.id === l.day));
  return l ? P[(P.findIndex((d) => d.id === l.day) + 1) % P.length] : P[0];
};

export const dayOf = (id) => state.plan.days.find((d) => d.id === id);
