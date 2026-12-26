/* Supersätze: benachbarte Übungen mit derselben Gruppe g gehören zusammen */
import { uid } from './utils.js';
import { exerciseInfo } from './exercises.js';

/* Indizes aller Übungen, die mit Übung i einen Supersatz bilden (mindestens [i]) */
export function groupOf(list, i) {
  const g = list[i] && list[i].g;
  if (!g) return [i];
  let a = i,
    z = i;
  while (a > 0 && list[a - 1].g === g) a--;
  while (z < list.length - 1 && list[z + 1].g === g) z++;
  return Array.from({ length: z - a + 1 }, (_, n) => a + n);
}

export const isLinked = (list, i) => !!(list[i] && list[i].g && list[i + 1] && list[i + 1].g === list[i].g);

/* Einzeln übrig gebliebene Übungen aus ihrer Gruppe nehmen, getrennte Gruppen neu benennen */
export function tidyGroups(list) {
  const seen = new Set();
  for (let i = 0; i < list.length;) {
    const G = groupOf(list, i);
    if (G.length < 2) delete list[i].g;
    else {
      const g = seen.has(list[i].g) ? uid() : list[i].g;
      G.forEach((n) => (list[n].g = g));
      seen.add(g);
    }
    i = G[G.length - 1] + 1;
  }
  return list;
}

/* Übung i mit der nächsten verbinden oder die Verbindung an dieser Stelle lösen */
export function toggleLink(list, i) {
  if (!list[i + 1]) return;
  const before = groupOf(list, i),
    after = groupOf(list, i + 1),
    g = uid();
  if (isLinked(list, i)) before.filter((n) => n > i).forEach((n) => (list[n].g = g));
  else [...before, ...after].forEach((n) => (list[n].g = g));
  tidyGroups(list);
}

/* Übung nach oben: innerhalb eines Supersatzes einzeln, sonst wandert der ganze Block */
export function moveUp(list, i) {
  const G = groupOf(list, i);
  if (i > G[0]) {
    [list[i - 1], list[i]] = [list[i], list[i - 1]];
    return;
  }
  if (!i) return;
  const target = groupOf(list, i - 1)[0];
  list.splice(target, 0, ...list.splice(i, G.length));
}

/* Merkt sich Reihenfolge und Gruppen, der Rückgabewert stellt beides wieder her */
export function snapshot(list) {
  const old = list.map((e) => [e, e.g]);
  return () => {
    list.splice(0, list.length, ...old.map(([e]) => e));
    old.forEach(([e, g]) => (g ? (e.g = g) : delete e.g));
  };
}

const doneSets = (e) => e.rows.filter((r) => r.ok && r.k !== 'W').length;
const openRow = (e) => e.rows.find((r) => !r.ok);

/* Pause nach einer Runde: die längste der beteiligten Übungen */
export const groupRest = (list, G) => Math.max(...G.map((n) => list[n].rest));

export function groupRound(list, G) {
  const total = Math.max(...G.map((n) => list[n].rows.filter((r) => r.k !== 'W').length)),
    open = G.filter((n) => openRow(list[n]));
  return [open.length ? Math.min(total, Math.min(...open.map((n) => doneSets(list[n]))) + 1) : total, total];
}

/* Nach einem abgehakten Satz: welche Übung ist dran, und kommt vorher eine Pause?
   Aufwärmsätze zuerst, danach reihum. Pause gibt es erst, wenn die Runde komplett ist. */
export function nextInGroup(list, cur, row) {
  const open = groupOf(list, cur).filter((n) => openRow(list[n]));
  if (!open.length) return null;
  const warm = open.filter((n) => openRow(list[n]).k === 'W');
  if (row.k === 'W' && warm.length) return { i: warm.includes(cur) ? cur : warm[0], rest: true };
  const least = Math.min(...open.map((n) => doneSets(list[n]))),
    i = open.find((n) => doneSets(list[n]) === least);
  return { i, rest: row.k === 'W' || least >= doneSets(list[cur]) };
}

/* Geschätzte Sekunden: im Supersatz zählt die Pause nur einmal pro Runde */
export function estimateSeconds(list) {
  let s = 0;
  for (let i = 0; i < list.length;) {
    const G = groupOf(list, i),
      E = G.map((n) => list[n]);
    if (G.length > 1)
      s += E.reduce((a, e) => a + e.sets * 45, 0) + Math.max(...E.map((e) => e.sets)) * groupRest(list, G);
    else s += exerciseInfo(E[0].name).k === 'c' ? E[0].lo * 60 : E[0].sets * (45 + E[0].rest);
    i = G[G.length - 1] + 1;
  }
  return s;
}
