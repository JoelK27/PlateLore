/* Zeichnet die aktive Ansicht und die Blätter darüber */
import { drawChart } from './components/chart.js';
import { iconButton } from './components/icons.js';
import { state, ui } from './state.js';
import { applyTheme } from './theme.js';
import { $ } from './utils.js';
import { libraryView } from './views/library.js';
import { planView } from './views/plan.js';
import { progressView } from './views/progress.js';
import { startView } from './views/start.js';
import { renderDock, renderFullscreen, renderMiniBar, tick, workoutView } from './views/workout.js';

export function openSheet(fn) {
  fn.y = 0;
  const t = ui.sheets[ui.sheets.length - 1];
  if (t) t.y = $('sheet').scrollTop;
  ui.sheets.push(fn);
  render();
  $('sheet').scrollTop = 0;
  $('sheet').focus({ preventScroll: true });
}

export function closeSheet() {
  ui.sheets.pop();
  render();
  const t = ui.sheets[ui.sheets.length - 1];
  if (t) $('sheet').scrollTop = t.y || 0;
}

export function render() {
  applyTheme();
  const run = state.run && ui.runOpen && ui.tab === 'start';
  $('app').innerHTML = run
    ? workoutView()
    : { start: startView, lib: libraryView, prog: progressView, plan: planView }[ui.tab]();
  $('nav').hidden = run;
  document
    .querySelectorAll('nav [data-v]')
    .forEach((b) =>
      b.dataset.v === ui.tab ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'),
    );
  if (run) renderDock();
  renderFullscreen();
  renderMiniBar();
  tick();
  const s = $('sheet'),
    f = ui.sheets[ui.sheets.length - 1];
  s.hidden = !f;
  document.documentElement.style.overflow = f || ui.fullscreen ? 'hidden' : '';
  if (f) {
    const r = f(),
      y = s.scrollTop;
    s.innerHTML = `<div class="w"><div class="sh sp">${iconButton(ui.sheets.length > 1 ? 'back' : 'x', 'close', 'Schließen')}<b>${r.t}</b><span class="ic"></span></div>${r.h}</div>`;
    s.scrollTop = y;
    drawChart();
  } else s.innerHTML = '';
}

export const renderKeepScroll = () => {
  const y = scrollY;
  render();
  scrollTo(0, y);
};
