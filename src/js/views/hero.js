import { FORM_AT, HEROES, formOf } from '../../../data/heroes.js';
import { formSvg, sceneSvg } from '../components/scenes.js';
import { openSheet } from '../render.js';
import { state } from '../state.js';
import { activeTheme } from '../theme.js';
import { nextDay } from '../plan.js';

export const activeHero = () =>
  Object.hasOwn(HEROES, activeTheme().scene) ? HEROES[activeTheme().scene] : null;

export function openHero() {
  openSheet(() => {
    const id = activeTheme().scene,
      h = activeHero();
    if (!h) return { t: '', h: '' };
    const n = state.logs.length,
      f = formOf(n),
      next = FORM_AT[f + 1],
      left = next - n;
    return {
      t: h.place ? 'Deine Welt' : 'Deine Figur',
      h: `<div data-c="${(nextDay() || { c: 'push' }).c}"><div class="hs">${sceneSvg(id, f)}</div>
      <h1 style="margin-top:18px">${h.n}</h1><p>${h.s}</p>
      <h2>${h.f[f]}</h2>
      <p class="mute">${next ? `Noch ${left} ${left === 1 ? 'Training' : 'Trainings'}${h.place ? ', bis sich die Welt verändert:' : ' bis zur Verwandlung'} „${h.f[f + 1]}“.` : 'Höchste Form erreicht. Mehr geht nicht, außer mehr Gewicht.'}</p>
      ${next ? `<div class="hb1" role="img" aria-label="${n} von ${next} Trainings"><i style="width:${((n - FORM_AT[f]) / (next - FORM_AT[f])) * 100}%"></i></div>` : ''}
      <div class="fms${h.place ? ' plc' : ''}">${h.f.map((name, i) => `<div class="${i > f ? 'lock' : ''}"><span>${formSvg(id, i)}</span><b>${name}</b><small>${i > f ? `ab ${FORM_AT[i]} Trainings` : i === f ? 'Aktuelle Form' : 'Freigeschaltet'}</small></div>`).join('')}</div>
      <button class="btn l" style="width:100%;margin-top:20px" data-act="design">Welt wechseln</button></div>`,
    };
  });
}
