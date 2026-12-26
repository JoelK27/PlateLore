import { EQ, GROUPS, MUS } from '../../../data/exercises.js';
import { SYNONYMS } from '../../../data/synonyms.js';
import { bodyMap, muscleHeat } from '../components/body-map.js';
import { allExercises, exerciseInfo } from '../exercises.js';
import { openSheet } from '../render.js';
import { state, ui } from '../state.js';
import { estimateOneRepMax, exerciseHistory, formatSet, workingSets } from '../stats.js';
import { $, escapeHtml, formatDate, formatNumber, normalizeText } from '../utils.js';

export function libraryList(cb, pat) {
  const tk = normalizeText(ui.filter.q).split(/\s+/).filter(Boolean);
  const L = allExercises().filter(
    (x) =>
      (!ui.filter.g || x.g === ui.filter.g) &&
      (!ui.filter.e || x.e === ui.filter.e) &&
      (!tk.length ||
        tk.every((t) => {
          const s = normalizeText([x.n, x.g, EQ[x.e], ...x.m1.map((m) => MUS[m])].join(' '));
          return s.includes(t) || (SYNONYMS[t] && s.includes(SYNONYMS[t]));
        })),
  );
  const used = new Map();
  for (const l of state.logs) for (const e of l.ex) if (!used.has(e.name)) used.set(e.name, e);
  const li = (x) =>
    `<li><button data-act="${cb}" data-n="${escapeHtml(x.n)}"><span><b>${escapeHtml(x.n)}</b><span class="mute s">${EQ[x.e]}${x.m1.length ? ' · ' + x.m1.map((m) => MUS[m]).join(', ') : ''}</span></span>${used.has(x.n) && workingSets(used.get(x.n)).length ? `<span class="e n s">${formatSet(workingSets(used.get(x.n))[0], x.k)}</span>` : ''}</button></li>`;
  if (!L.length)
    return `<p style="padding:24px 0 14px">Nichts gefunden.</p><button class="btn l" data-act="newex">Eigene Übung anlegen</button>`;
  let o = '';
  const sec = (t, A) => {
    if (A.length)
      o += `<h2 class="gh" style="margin:0">${escapeHtml(t)} <span class="mute" style="font-weight:500">${A.length}</span></h2><ul class="list">${A.map(li).join('')}</ul>`;
  };
  const plain = !ui.filter.q && !ui.filter.g && !ui.filter.e;
  if (pat && plain)
    sec(
      'Direkte Alternativen',
      L.filter((x) => x.pat === pat),
    );
  if (!pat && plain) sec('Zuletzt trainiert', [...used.keys()].slice(0, 6).map(exerciseInfo));
  for (const g of [...GROUPS, 'Eigene'])
    sec(
      g,
      L.filter((x) => x.g === g).sort((a, b) => a.n.localeCompare(b.n, 'de')),
    );
  return o;
}

export const libraryFilters = () =>
  `<div class="lh"><input class="fi" id="q" type="search" placeholder="Suchen, z. B. Rudern Kabel" aria-label="Übung suchen" value="${escapeHtml(ui.filter.q)}" autocomplete="off"><div class="chips" style="margin-top:6px"><button data-act="lg" data-g="" aria-pressed="${!ui.filter.g}">Alle</button>${[...GROUPS, ...(state.custom.length ? ['Eigene'] : [])].map((g) => `<button data-act="lg" data-g="${g}" aria-pressed="${ui.filter.g === g}">${g}</button>`).join('')}</div><div class="chips"><button data-act="le" data-e="" aria-pressed="${!ui.filter.e}">Jedes Gerät</button>${Object.entries(
    EQ,
  )
    .map(([k, v]) => `<button data-act="le" data-e="${k}" aria-pressed="${ui.filter.e === k}">${v}</button>`)
    .join('')}</div></div>`;

export const libraryView = () => {
  ui.libraryAction = 'detail';
  ui.libraryPattern = '';
  return `<section class="v"><div class="w"><div class="sp"><h1 style="font-size:clamp(24px,7.4vw,36px)">${allExercises().length} Übungen</h1><button class="btn l" data-act="newex" style="flex:none">+ Eigene</button></div>${libraryFilters()}<div id="ll">${libraryList('detail', '')}</div></div></section>`;
};

export function openPicker(title, fn, pat) {
  Object.assign(ui.filter, { q: '', g: '', e: '' });
  openPicker.fn = fn;
  openSheet(() => {
    ui.libraryAction = 'choose';
    ui.libraryPattern = pat || '';
    return {
      t: title,
      h: libraryFilters() + `<div id="ll">${libraryList('choose', ui.libraryPattern)}</div>`,
    };
  });
}

export function openExercise(n) {
  openSheet(() => {
    const x = exerciseInfo(n),
      k = x.k,
      h = exerciseHistory(n),
      P = h.flatMap((q) => q.sets);
    if (k !== 'w' && ui.metric === 'e') ui.metric = 'w';
    const bw =
        P.length && k !== 'a' ? P.reduce((a, s) => (s.w > a.w || (s.w === a.w && s.r > a.r) ? s : a)) : null,
      be = k === 'w' && P.length ? Math.max(...P.map(estimateOneRepMax)) : 0;
    return {
      t: 'Übung',
      h: `<h1>${escapeHtml(n)}</h1><p class="mute">${escapeHtml(x.g)} · ${EQ[x.e]}${x.comp ? ' · Grundübung' : ''}</p>
  ${x.m1.length && x.m1[0] !== 'cardio' ? `<div class="mm" style="margin:18px 0"><div>${bodyMap(muscleHeat([n]), 'Beanspruchte Muskeln')}</div><div><b>${x.m1.map((m) => MUS[m]).join(', ')}</b>${x.m2.length ? `<p class="mute" style="margin-top:6px">unterstützend: ${x.m2.map((m) => MUS[m]).join(', ')}</p>` : ''}</div></div>` : ''}
  ${bw ? `<div class="kp" style="margin:20px 0"><div><b class="n" style="font-size:24px">${formatSet(bw, k)}</b><span>Bester Satz</span></div>${be ? `<div><b class="n" style="font-size:24px">${formatNumber(Math.round(be * 2) / 2)} kg</b><span>1RM geschätzt</span></div>` : ''}<div><b class="n" style="font-size:24px">${h.length}</b><span>${h.length === 1 ? 'Training' : 'Trainings'}</span></div></div>` : ''}
  ${h.length > 1 ? `${k === 'w' ? `<div class="seg"><button data-act="met" data-m="w" aria-pressed="${ui.metric === 'w'}">Gewicht</button><button data-act="met" data-m="e" aria-pressed="${ui.metric === 'e'}">1RM</button></div>` : ''}<div id="ch" data-n="${escapeHtml(n)}" style="height:210px;margin-top:10px"></div>` : ''}
  <h2>Notiz</h2><textarea class="fi" id="note" data-n="${escapeHtml(n)}" placeholder="Sitzhöhe, Griffbreite, worauf du achten willst" aria-label="Notiz zur Übung">${escapeHtml(state.notes[n] || '')}</textarea>
  ${
    h.length
      ? `<h2>Verlauf</h2><ul class="list">${h
          .slice(0, 20)
          .map(
            (q) =>
              `<li><div class="r"><span>${formatDate(q.t)}</span><span class="e n s">${q.sets.map((s) => formatSet(s, k)).join('<br>')}</span></div></li>`,
          )
          .join('')}</ul>`
      : '<p class="mute" style="margin-top:20px">Sobald du die Übung trainierst, siehst du hier Verlauf, Bestleistung und Kurve.</p>'
  }
  <div class="row" style="margin-top:22px"><button class="btn" data-act="toplan" data-n="${escapeHtml(n)}">Zum Plan hinzufügen</button>${state.custom.includes(x) ? `<button class="btn l" data-act="delcust" data-n="${escapeHtml(n)}">Übung löschen</button>` : ''}</div>`,
    };
  });
}

export const refreshLibrary = () => {
  const o = $('sheet').querySelector('#ll') || $('ll');
  if (o) o.innerHTML = libraryList(ui.libraryAction, ui.libraryPattern);
};
