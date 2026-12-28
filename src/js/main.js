/* Einstieg: Ereignisse verbinden, Zustand laden, App starten */
import { actions, setRowValue } from './actions.js';
import { restoreBackup } from './backup.js';
import { drawChart } from './components/chart.js';
import { plates } from './components/plates.js';
import { runUndo, toast } from './components/toast.js';
import { keepScreenOn, playBeep, unlockAudio } from './device.js';
import { allExercises, exerciseInfo } from './exercises.js';
import { dayOf } from './plan.js';
import { closeSheet, render } from './render.js';
import { loadState, save, state, ui } from './state.js';
import { formatSet } from './stats.js';
import { cleanTheme } from './theme.js';
import { storeThemeImage } from './theme-image.js';
import { $, formatNumber, parseNumber } from './utils.js';
import { refreshLibrary } from './views/library.js';
import { activeSetIndex, tick } from './views/workout.js';

document.addEventListener('click', (ev) => {
  const b = ev.target.closest('[data-act]');
  if (b && actions[b.dataset.act]) actions[b.dataset.act](b);
});

document.addEventListener('input', (ev) => {
  const t = ev.target;
  if (t.id === 'q') {
    ui.filter.q = t.value;
    refreshLibrary();
  }
  if (t.id === 'note') {
    const v = t.value.trim();
    if (v) state.notes[t.dataset.n] = v;
    else delete state.notes[t.dataset.n];
    save();
  }
  if (t.dataset.dn && t.value.trim()) {
    dayOf(t.dataset.dn).name = t.value.trim();
    save();
  }
});

document.addEventListener('focusin', (ev) => {
  if (ev.target.matches('.st input,.cf input')) ev.target.select();
});

document.addEventListener('change', (ev) => {
  const t = ev.target,
    d = t.dataset;
  if (t.id === 'bf') {
    if (t.files[0]) t.files[0].text().then(restoreBackup, () => toast('Datei konnte nicht gelesen werden'));
    return;
  }
  if (t.id === 'tf') {
    if (t.files[0])
      storeThemeImage(t.files[0]).then(
        (ratio) => {
          /* Startwerte: hohe Bilder bekommen mehr Platz, Gesichter sitzen meist oben */
          state.theme = {
            ...cleanTheme(state.theme),
            scene: 'image',
            x: 0.5,
            y: ratio < 1.2 ? 0.35 : 0.5,
            z: 1,
            tall: ratio < 1.6,
          };
          save();
          render();
        },
        (e) =>
          toast(
            e.message === 'format'
              ? 'Dieses Bildformat lässt sich hier nicht öffnen'
              : 'Zu wenig Speicherplatz für das Bild',
          ),
      );
    return;
  }
  if (d.tc) {
    state.theme = cleanTheme({ ...state.theme, c: { ...state.theme.c, [d.tc]: t.value } });
    save();
    render();
    return;
  }
  if (d.set) {
    if (d.set === 'bar') {
      const v = parseNumber(t.value);
      if (v != null) state.set.bar = v;
    } else state.set[d.set] = t.checked;
    save();
    if (d.set === 'snd' && t.checked) {
      unlockAudio();
      playBeep();
    }
    return;
  }
  if (d.ef) {
    const e = dayOf(d.id).ex[+d.i],
      v = parseNumber(t.value);
    if (v != null && (v > 0 || d.ef === 'rest')) {
      e[d.ef] =
        d.ef === 'step'
          ? v
          : Math.min(d.ef === 'sets' ? 20 : 3600, Math.max(d.ef === 'rest' ? 0 : 1, Math.round(v)));
      if (e.lo > e.hi) d.ef === 'lo' ? (e.hi = e.lo) : (e.lo = e.hi);
    }
    save();
    setTimeout(render, 0);
    return;
  }
  if (d.log) {
    const s = state.logs.find((l) => l.id === d.log).ex[+d.i].sets[+d.j],
      v = parseNumber(t.value);
    if (v != null) s[d.f] = d.f === 'r' ? Math.round(v) : v;
    t.value = formatNumber(s[d.f]).replace(/\s/g, '');
    save();
    return;
  }
  if (t.closest('.st') && state.run) {
    const e = state.run.ex[state.run.cur],
      v = parseNumber(t.value);
    if (v != null) setRowValue(e, +d.j, d.f, d.f === 'r' ? Math.round(v) : v);
    save();
    /* Felder an Ort und Stelle aktualisieren, damit ein Tipp auf „Satz fertig“ nicht verloren geht */
    document.querySelectorAll('#cur .st input').forEach((q) => {
      const x = e.rows[+q.dataset.j][q.dataset.f];
      q.value = x == null ? '' : formatNumber(x).replace(/\s/g, '');
    });
    const j = activeSetIndex();
    if (j >= 0) {
      const X = document.querySelectorAll('#cur .stp .x');
      X[0].textContent = formatNumber(e.rows[j].w);
      X[1].textContent = e.rows[j].r;
      const p = document.querySelector('#cur .pl'),
        h = exerciseInfo(e.name).e === 'L' ? plates(e.rows[j].w) : '';
      if (p) p.outerHTML = h;
      else if (h) document.querySelector('#cur .big').insertAdjacentHTML('afterend', h);
      const m = document.querySelector('#dock .go small');
      if (m)
        m.textContent =
          e.rows[j].w == null
            ? 'Erst Gewicht einstellen'
            : e.name + ', ' + formatSet(e.rows[j], exerciseInfo(e.name).k);
    }
  }
});

document.addEventListener('submit', (ev) => {
  ev.preventDefault();
  if (ev.target.id !== 'nf') return;
  const n = $('nn').value.trim();
  if (!n) return;
  if (allExercises().some((x) => x.n.toLowerCase() === n.toLowerCase())) {
    toast('Diese Übung gibt es schon');
    return;
  }
  state.custom.push({
    n,
    g: 'Eigene',
    pat: '',
    e: $('ne').value,
    k: $('nk').value,
    comp: false,
    m1: [$('nm').value],
    m2: [],
  });
  save();
  closeSheet();
  Object.assign(ui.filter, { q: '', g: '', e: '' });
  render();
  toast(n + ' gespeichert');
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (ui.fullscreen) actions.unfocus();
    else if (ui.sheets.length) closeSheet();
  }
  if (e.key === 'Enter' && e.target.matches('.st input,.cf input')) e.target.blur();
});

document.addEventListener('visibilitychange', () => {
  if (!document.hidden && state.run) {
    keepScreenOn();
    tick();
  }
});

let lastWidth = innerWidth;

addEventListener('resize', () => {
  if (innerWidth !== lastWidth) {
    lastWidth = innerWidth;
    drawChart();
  }
});

loadState();

save();

render();

$('tundo').addEventListener('click', runUndo);

setInterval(tick, 250);

if (state.run) keepScreenOn();

try {
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost'))
    navigator.serviceWorker.register('sw.js').catch(() => {});
} catch (e) {}

try {
  navigator.storage && navigator.storage.persist && navigator.storage.persist().catch(() => {});
} catch (e) {}
