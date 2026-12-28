export const CHECK_ICON = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';

export const ICON_PATHS = {
  x: 'M6 6l12 12M18 6L6 18',
  back: 'M15 5l-7 7 7 7',
  dn: 'M5 9l7 7 7-7',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
  up: 'M12 19V5M6 11l6-6 6 6',
  swap: 'M4 8h15l-4-4M20 16H5l4 4',
  full: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
  palette:
    'M12 3a9 9 0 1 0 0 18c1.7 0 2-1.200 1.400-2.300-.7-1.400.2-2.700 1.800-2.700H18a3 3 0 0 0 3-3.200C20.700 7 16.900 3 12 3zM7.500 11.500h.01M10.500 7.500h.01M15.500 8h.01',
  link: 'M9 15l6-6M11 6.5l1.6-1.6a4.2 4.2 0 0 1 6 6L17 12.5M13 17.5l-1.6 1.6a4.2 4.2 0 0 1-6-6L7 11.5',
  nx: 'M9 5l7 7-7 7',
};

export const iconButton = (k, act, label, data = '') =>
  `<button class="ic" data-act="${act}" ${data} aria-label="${label}"><svg viewBox="0 0 24 24"><path d="${ICON_PATHS[k]}"/></svg></button>`;
