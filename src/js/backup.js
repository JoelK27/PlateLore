/* Backup als Datei oder Text und die Erinnerung daran */
import { toast } from './components/toast.js';
import { closeSheet, openSheet, render } from './render.js';
import { normalizeState, save, setState, state, ui } from './state.js';
import { escapeHtml, formatDate, now } from './utils.js';

export const REMIND_AFTER = 10; // Trainings ohne Backup bis zur Erinnerung
const REMIND_AGAIN = 3; // Trainings bis zur nächsten, nach „Später“

export const logsSinceBackup = () => state.logs.filter((l) => l.end > state.backup.t).length;

export const backupDue = () => logsSinceBackup() >= Math.max(REMIND_AFTER, state.backup.later || 0);

export function backupStatus() {
  const n = logsSinceBackup();
  if (!state.backup.t) return n ? 'Noch kein Backup erstellt.' : 'Noch nichts zu sichern.';
  return `Letztes Backup: ${formatDate(state.backup.t)}. ${n ? `Seitdem ${n} ${n === 1 ? 'Training' : 'Trainings'}.` : 'Alles gesichert.'}`;
}

const backupText = () => JSON.stringify({ ...state, run: null });

function markSaved(message) {
  state.backup = { t: now() };
  save();
  render();
  toast(message);
}

function fileName() {
  const d = new Date(),
    p = (n) => String(n).padStart(2, '0');
  return `platelore-backup-${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}.json`;
}

function download(file) {
  const url = URL.createObjectURL(file),
    a = document.createElement('a');
  a.href = url;
  a.download = file.name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 6e4);
  markSaved('Backup-Datei erstellt. Du findest sie bei deinen Downloads.');
}

/* Handy: Teilen-Menü mit „In Dateien sichern“. Sonst normaler Download. */
export async function saveBackupFile() {
  if (window.self !== window.top) return copyBackup(); // eingebettete Vorschau erlaubt keine Dateien
  const file = new File([backupText()], fileName(), { type: 'application/json' });
  if (
    matchMedia('(pointer: coarse)').matches &&
    navigator.canShare &&
    navigator.canShare({ files: [file] })
  ) {
    try {
      await navigator.share({ files: [file] });
      markSaved('Backup gesichert');
      return;
    } catch (e) {
      if (e.name === 'AbortError') return;
    }
  }
  download(file);
}

export async function copyBackup() {
  const text = backupText();
  try {
    await navigator.clipboard.writeText(text);
    markSaved('Backup kopiert. Füge es z. B. in deine Notizen ein.');
  } catch (e) {
    openSheet(() => ({
      t: 'Backup',
      h: `<h1>Backup</h1><p>Kopieren ging nicht automatisch. Markiere den Text und kopiere ihn.</p><textarea class="fi" readonly style="margin-top:12px;min-height:50vh" aria-label="Backup-Text">${escapeHtml(text)}</textarea>`,
    }));
  }
}

export function postponeBackup() {
  state.backup.later = logsSinceBackup() + REMIND_AGAIN;
  save();
}

export function openRestore() {
  if (state.run) {
    toast('Beende zuerst das laufende Training');
    return;
  }
  openSheet(() => ({
    t: 'Backup',
    h: `<h1>Backup einspielen</h1><p>Ersetzt Plan und Verlauf auf diesem Gerät.</p>
    <label class="btn" style="margin:18px 0;position:relative">Datei auswählen<input type="file" id="bf" accept=".json,application/json,text/plain" style="position:absolute;inset:0;opacity:0;width:100%;cursor:pointer"></label>
    <h2>Oder als Text</h2><textarea class="fi" id="ib" aria-label="Backup-Text" placeholder="Backup-Text hier einfügen"></textarea>
    <button class="btn l" style="margin-top:10px" data-act="doimp">Text einspielen</button>`,
  }));
}

export function restoreBackup(text) {
  let next;
  try {
    const d = JSON.parse(text);
    if (!d.plan || !Array.isArray(d.plan.days) || !Array.isArray(d.logs)) throw 0;
    if (!d.logs.every((l) => l.t && Array.isArray(l.ex))) throw 0;
    next = normalizeState(d);
  } catch (e) {
    toast('Das ist kein gültiges Backup');
    return;
  }
  const before = state,
    n = next.logs.length;
  next.run = null;
  next.backup = { t: now() };
  setState(next);
  ui.planDraft = null;
  ui.pickedDay = null;
  save();
  closeSheet();
  toast(`Backup mit ${n} ${n === 1 ? 'Training' : 'Trainings'} eingespielt`, () => setState(before));
}
