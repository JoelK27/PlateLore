import { FONTS, THEMES } from '../../../data/themes.js';
import { SCENE_IDS } from '../components/scenes.js';
import { openSheet } from '../render.js';
import { state } from '../state.js';
import { cleanTheme, sceneHtml, themeId } from '../theme.js';
import { imageHtml, themeImage } from '../theme-image.js';
import { MAX_ZOOM } from './crop.js';

const card = (id, t, name, text) => {
  const on = themeId() === id;
  return `<button class="tc" data-act="skin" data-k="${id}" aria-pressed="${on}" style="--f:${t.c.push}">
    <span class="pv">${
      sceneHtml(t) ||
      `<span class="pl4">${Object.values(t.c)
        .map((c) => `<i style="background:${c}"></i>`)
        .join('')}</span>`
    }</span>
    <span class="tx"><b style="font-family:'${FONTS[t.font].f}';font-size:${Math.round(17 * FONTS[t.font].s)}px">${name}</b><span class="mute s">${text}</span>
    <span class="cs">${Object.values(t.c)
      .map((c) => `<i style="background:${c}"></i>`)
      .join('')}${on ? '<em>Aktiv</em>' : ''}</span></span></button>`;
};

/* Gruppe: '' = Original, 'grim' = düster, 'calm' = ohne Figur */
const cards = (group) =>
  Object.entries(THEMES)
    .filter(([, x]) => (x.grim ? 'grim' : x.calm ? 'calm' : '') === group)
    .map(([id, x]) => card(id, x, x.n, x.d))
    .join('');

const choice = (field, options, value) =>
  `<div class="seg">${options.map(([k, n]) => `<button data-act="own" data-f="${field}" data-k="${k}" aria-pressed="${k === value}">${n}</button>`).join('')}</div>`;

export function openDesign() {
  openSheet(() => {
    const own = themeId() === 'own',
      t = cleanTheme(state.theme);
    return {
      t: 'Design',
      h: `<h1>Wähl deine Welt</h1>
      <div class="tcs">${cards('')}
      ${state.theme ? card('own', t, 'Eigenes Design', 'Selbst zusammengestellt') : ''}</div>
      <h2>Düstere Welten</h2><div class="tcs">${cards('grim')}</div>
      <h2>Welten ohne Figur</h2><div class="tcs">${cards('calm')}</div>
      <label class="opt">Comic-Ausruf beim Abhaken<input type="checkbox" data-set="fx" ${state.set.fx ? 'checked' : ''}></label>
      ${
        own
          ? `<h2 id="own">Dein Design</h2>
      <div class="cp">${[
        ['push', 'Push'],
        ['pull', 'Pull'],
        ['legs', 'Beine'],
        ['full', 'Ganzkörper'],
      ]
        .map(([k, n]) => `<label>${n}<input type="color" data-tc="${k}" value="${t.c[k]}"></label>`)
        .join('')}</div>
      <h2>Bild auf der Startseite</h2>
      ${choice('scene', [['', 'Keins'], ...SCENE_IDS.map((s) => [s, Object.values(THEMES).find((x) => x.scene === s).n]), ...(themeImage() ? [['image', 'Eigenes Bild']] : [])], t.scene)}
      <div class="row" style="margin-top:10px"><label class="btn" style="position:relative">${themeImage() ? 'Anderes Bild wählen' : 'Eigenes Bild wählen'}<input type="file" id="tf" accept="image/*" style="position:absolute;inset:0;opacity:0;width:100%;cursor:pointer"></label>${themeImage() ? '<button class="btn l" data-act="noimage">Bild löschen</button>' : ''}</div>
      ${
        t.scene === 'image' && themeImage()
          ? `<div class="crop${t.tall ? ' tall' : ''}" tabindex="0" role="group" aria-label="Ausschnitt, mit den Pfeiltasten verschieben">${imageHtml(t, themeImage())}</div>
      <p class="mute s" style="margin:8px 0 0">Bild mit dem Finger verschieben, mit zwei Fingern oder dem Regler vergrößern.</p>
      <label class="zm">Zoom<input type="range" id="tz" min="0" max="${MAX_ZOOM}" step="0.01" value="${t.z}"></label>
      <div class="seg"><button data-act="crop" data-z="1">Rahmen füllen</button><button data-act="crop" data-z="0">Ganzes Bild zeigen</button></div>
      <p class="s" style="margin:14px 0 8px">Höhe auf der Startseite</p>${choice(
        'tall',
        [
          ['', 'Flach'],
          ['1', 'Hoch'],
        ],
        t.tall ? '1' : '',
      )}`
          : ''
      }
      <p class="mute s" style="margin-top:10px">Das Bild bleibt auf diesem Gerät und ist nicht im Backup enthalten.</p>
      <h2>Überschriften</h2><div class="seg">${Object.entries(FONTS)
        .map(
          ([k, f]) =>
            `<button data-act="own" data-f="font" data-k="${k}" aria-pressed="${k === t.font}" style="font-family:'${f.f}';font-size:17px">${f.n}</button>`,
        )
        .join('')}</div>
      <h2>Hintergrund</h2>${choice(
        'mode',
        [
          ['auto', 'Wie das Handy'],
          ['light', 'Hell'],
          ['dark', 'Dunkel'],
        ],
        t.mode,
      )}`
          : `<button class="btn l" style="width:100%;margin-top:18px" data-act="ownstart">${state.theme ? 'Eigenes Design bearbeiten' : 'Eigenes Design erstellen'}</button>`
      }`,
    };
  });
}
