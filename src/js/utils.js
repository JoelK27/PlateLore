/* Kleine Helfer ohne Bezug zur App */

export const $ = (id) => document.getElementById(id);

export const escapeHtml = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );

export const uid = () => Math.random().toString(36).slice(2, 9);

export const now = () => Date.now();

export const formatNumber = (n) =>
  n == null || isNaN(n) ? '–' : (+n).toLocaleString('de-AT', { maximumFractionDigits: 2 });

export const parseNumber = (v) => {
  const n = parseFloat(String(v).replace(',', '.'));
  return isNaN(n) || n < 0 ? null : n;
};

export const formatTime = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');

export function formatDate(t) {
  const d = new Date(t),
    n = new Date(),
    y = new Date();
  y.setDate(n.getDate() - 1);
  if (d.toDateString() === n.toDateString()) return 'heute';
  if (d.toDateString() === y.toDateString()) return 'gestern';
  return d.toLocaleDateString('de-AT', {
    weekday: 'short',
    day: 'numeric',
    month: 'numeric',
    ...(d.getFullYear() !== n.getFullYear() ? { year: '2-digit' } : {}),
  });
}

export const normalizeText = (s) =>
  s
    .toLowerCase()
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’'()-]/g, ' ');
