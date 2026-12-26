import { render } from '../render.js';
import { save, state, ui } from '../state.js';
import { $ } from '../utils.js';

export let pendingUndo = null;

export let toastTimer;

export function toast(m, u) {
  pendingUndo = u || null;
  $('tmsg').textContent = m;
  $('tundo').hidden = !u;
  $('toast').hidden = false;
  $('toast').classList.toggle('up', !!state.run && ui.runOpen);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    $('toast').hidden = true;
    pendingUndo = null;
  }, 6000);
}

export function runUndo() {
  const u = pendingUndo;
  pendingUndo = null;
  $('toast').hidden = true;
  if (u) {
    u();
    save();
    render();
  }
}
