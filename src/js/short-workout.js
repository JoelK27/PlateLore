/* Kurzversion: kürzt einen Trainingstag auf eine gewünschte Dauer */
import { exerciseInfo } from './exercises.js';
import { estimateSeconds, tidyGroups } from './supersets.js';

const CHOICES = [20, 30, 45, 60]; // Minuten
const MIN_SETS = 2;
const TOLERANCE = 1.05; // die Zeit darf knapp überschritten werden

/* Nur Zeiten anbieten, die wirklich kürzer sind als der ganze Tag */
export const shortChoices = (day) => CHOICES.filter((m) => m * 60 * TOLERANCE < estimateSeconds(day.ex));

/* Wichtig ist zuerst, was einen neuen Hauptmuskel trainiert, dann Grundübungen, dann die Reihenfolge im Plan */
function mostImportant(rest, covered) {
  const score = (e) => {
    const x = exerciseInfo(e.name);
    return (x.m1.some((m) => !covered.has(m)) ? 2 : 0) + (x.comp ? 1 : 0);
  };
  return rest.reduce((best, e) => (score(e) > score(best) ? e : best));
}

export function shortenDay(day, minutes) {
  const limit = minutes * 60 * TOLERANCE,
    rest = [...day.ex],
    sets = new Map(),
    covered = new Set();
  /* Auswahl immer in Plan-Reihenfolge; Supersätze bleiben, wenn alle Partner dabei sind */
  const build = (extra, n) =>
    tidyGroups(
      day.ex
        .filter((e) => sets.has(e) || e === extra)
        .map((e) => ({ ...e, sets: e === extra ? n : sets.get(e) })),
    );
  while (rest.length) {
    const e = mostImportant(rest, covered);
    rest.splice(rest.indexOf(e), 1);
    let n = e.sets;
    while (n > MIN_SETS && estimateSeconds(build(e, n)) > limit) n--;
    if (sets.size && estimateSeconds(build(e, n)) > limit) continue;
    sets.set(e, n);
    exerciseInfo(e.name).m1.forEach((m) => covered.add(m));
  }
  const ex = build();
  return {
    ex,
    minutes: Math.round(estimateSeconds(ex) / 60),
    dropped: day.ex.filter((e) => !sets.has(e)).map((e) => e.name),
  };
}
