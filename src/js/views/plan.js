import { UNIT_LABELS } from '../../../data/equipment.js';
import { GOALS, PLAN_TEMPLATES } from '../../../data/plans.js';
import { backupStatus } from '../backup.js';
import { ICON_PATHS, iconButton } from '../components/icons.js';
import { exerciseInfo } from '../exercises.js';
import { dayOf, estimateMinutes } from '../plan.js';
import { openSheet } from '../render.js';
import { state, ui } from '../state.js';
import { groupOf, isLinked } from '../supersets.js';
import { activeTheme, themeId } from '../theme.js';
import { escapeHtml, formatNumber } from '../utils.js';

export function planView() {
  const P = state.plan;
  ui.planDraft = ui.planDraft || {
    tpl: PLAN_TEMPLATES[P.tpl] ? P.tpl : 'ppl',
    goal: P.goal || 'hyp',
    freq: P.freq,
  };
  const T = PLAN_TEMPLATES[ui.planDraft.tpl];
  if (!T.f.includes(ui.planDraft.freq)) ui.planDraft.freq = T.f[1];
  const sg = (act, A, v) =>
    `<div class="seg">${A.map(([k, n]) => `<button data-act="${act}" data-k="${k}" aria-pressed="${k == v}">${n}</button>`).join('')}</div>`;
  return `<section class="v"><div class="w"><h1>Dein Plan</h1>
  <ul class="list">${P.days.map((d) => `<li><button data-act="editday" data-id="${d.id}"><span class="dot" data-c="${d.c}"></span><span style="flex:1"><b>${escapeHtml(d.name)}</b><span class="mute s">${d.ex.map((e, i) => escapeHtml(e.name) + (i === d.ex.length - 1 ? '' : isLinked(d.ex, i) ? ' + ' : ', ')).join('') || 'Noch leer'}</span></span><span class="e s">${estimateMinutes(d)} Min.</span></button></li>`).join('')}</ul>
  <button class="btn l" style="margin-top:14px" data-act="addday">Trainingstag hinzufügen</button>
  <h2>Trainings pro Woche</h2>${sg(
    'freq',
    (PLAN_TEMPLATES[P.tpl] ? PLAN_TEMPLATES[P.tpl].f : [2, 3, 4, 5, 6]).map((n) => [n, n + '×']),
    P.freq,
  )}
  <p class="mute s" style="margin-top:10px">Die Tage laufen der Reihe nach durch, egal an welchem Wochentag du gehst.${P.tpl === 'ppl' ? (P.freq == 6 ? ' Bei 6× trainierst du jeden Muskel zweimal pro Woche.' : ` Bei ${P.freq}× startet die nächste Woche dort, wo du aufgehört hast.`) : ''}</p>
  <h2>Neuen Plan erstellen</h2>${sg(
    'gt',
    Object.entries(PLAN_TEMPLATES).map(([k, t]) => [k, t.n]),
    ui.planDraft.tpl,
  )}<div style="height:10px"></div>${sg(
    'gg',
    Object.entries(GOALS).map(([k, g]) => [k, g.n]),
    ui.planDraft.goal,
  )}<p class="mute s" style="margin:10px 0 14px">${GOALS[ui.planDraft.goal].d}</p>
  <div class="row"><button class="btn" data-act="gen">Plan ersetzen</button>${state.old ? '<button class="btn l" data-act="oldplan">Vorigen Plan zurückholen</button>' : ''}</div>
  <h2>Einstellungen</h2>
  <button class="opt" style="width:100%" data-act="design"><span>Design</span><b>${themeId() === 'own' ? 'Eigenes Design' : activeTheme().n}</b></button>
  <label class="opt">Ton am Ende der Pause<input type="checkbox" data-set="snd" ${state.set.snd ? 'checked' : ''}></label>
  <label class="opt">Vibration (nur Android)<input type="checkbox" data-set="vib" ${state.set.vib ? 'checked' : ''}></label>
  <label class="opt">Bildschirm im Training anlassen<input type="checkbox" data-set="wl" ${state.set.wl ? 'checked' : ''}></label>
  <label class="opt">Gewicht der Langhantel in kg<input type="text" inputmode="decimal" data-set="bar" value="${formatNumber(state.set.bar)}"></label>
  <h2>Backup</h2><p class="mute s" style="margin-bottom:12px">Alles liegt nur auf diesem Gerät. ${backupStatus()}</p><div class="row"><button class="btn" data-act="exp">Backup-Datei sichern</button><button class="btn l" data-act="imp">Einspielen</button><button class="btn l" data-act="expcopy">Als Text kopieren</button></div></div></section>`;
}

export function openDay(id) {
  openSheet(() => {
    const d = dayOf(id);
    if (!d) return { t: '', h: '' };
    return {
      t: 'Tag bearbeiten',
      h: `<div data-c="${d.c}"><input class="fi" data-dn="${id}" value="${escapeHtml(d.name)}" maxlength="24" aria-label="Name des Tages" style="font-weight:800;font-size:22px">
  <div class="seg" style="margin:10px 0 6px">${[
    ['push', 'Rot'],
    ['pull', 'Blau'],
    ['legs', 'Gelb'],
    ['full', 'Grün'],
  ]
    .map(
      ([c, n]) =>
        `<button data-c="${c}" data-act="dc" data-id="${id}" data-k="${c}" aria-pressed="${d.c === c}" style="${d.c === c ? 'background:var(--f);color:var(--on)' : ''}">${n}</button>`,
    )
    .join('')}</div>
  ${d.ex
    .map((e, i) => {
      const k = exerciseInfo(e.name).k,
        A = `data-id="${id}" data-i="${i}"`,
        f = (l, q) =>
          `<label>${l}<input class="n" inputmode="decimal" data-ef="${q}" ${A} value="${formatNumber(e[q])}"></label>`;
      const G = groupOf(d.ex, i),
        ss = G.length > 1,
        linked = isLinked(d.ex, i);
      return `<div class="pe${ss ? ' ss' : ''}${ss && i === G[0] ? ' first' : ''}${ss && !linked ? ' last' : ''}">${ss && i === G[0] ? '<p class="ssl">Supersatz</p>' : ''}<div class="sp" style="min-height:58px"><b style="flex:1;overflow-wrap:anywhere">${escapeHtml(e.name)}</b><span style="display:flex">${i ? iconButton('up', 'eup', 'Nach oben', A) : ''}${iconButton('swap', 'eswap', 'Tauschen', A)}${iconButton('x', 'erm', 'Entfernen', A)}</span></div><div class="cf">${f('Sätze', 'sets')}${f(UNIT_LABELS[k][1] + ' von', 'lo')}${f('bis', 'hi')}${f('Pause s', 'rest')}${f('+ kg', 'step')}</div></div>${i < d.ex.length - 1 ? `<button class="lk${linked ? ' ss' : ''}" data-act="elink" ${A} aria-pressed="${linked}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON_PATHS.link}" /></svg>${linked ? 'Verbindung lösen' : 'Als Supersatz verbinden'}</button>` : ''}`;
    })
    .join('')}
  <div class="row" style="margin-top:18px"><button class="btn" data-act="eadd" data-id="${id}">Übung hinzufügen</button>${state.plan.days.length > 1 ? `<button class="btn l" data-act="delday" data-id="${id}">Tag löschen</button>` : ''}</div></div>`,
    };
  });
}
