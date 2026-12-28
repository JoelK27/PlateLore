/* Eigene Heldenfiguren der Welten, bis zur Taille. Kopfmitte liegt bei (0, 0), Blick leicht nach links.
   stage 0–3 ist die Verwandlungsstufe: Die Muskeln wachsen mit, ab 1 Aura, ab 2 Ring und leuchtende Augen, ab 3 Schwingen. */
const LN = '#120c14';
let serial = 0; // eindeutige Namen für Ausschnitte und Verläufe
const each = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const noise = (n) => {
  const x = Math.sin(n * 91.7) * 24634.6;
  return x - Math.floor(x);
};
/* Fläche mit feiner Kontur; w = 0 ohne Kontur */
const p = (fill, d, w = 1.3, a = '') =>
  `<path d="${d}" style="fill:${fill}"${w ? ` stroke="${LN}" stroke-width="${w}" stroke-linejoin="round"` : ''} ${a}/>`;
const l = (color, w, d, a = '') =>
  `<path d="${d}" style="stroke:${color}" fill="none" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${a}/>`;
const c = (fill, x, y, r, w = 0, a = '') =>
  `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${fill}"${w ? ` stroke="${LN}" stroke-width="${w}"` : ''} ${a}/>`;
const at = (t, s) => `<g transform="${t}">${s}</g>`;
const both = (s) => s + at('scale(-1 1)', s);

/* Spitz zulaufende Strähne: Ansatz, Biegung, Spitze, Breite */
function lock([x, y, cx, cy, tx, ty, w], fill, line = 1.1, a = '') {
  const len = Math.hypot(cx - x, cy - y) || 1,
    nx = (-(cy - y) / len) * (w / 2),
    ny = ((cx - x) / len) * (w / 2),
    f = (v) => v.toFixed(1);
  return p(
    fill,
    `M${f(x + nx)} ${f(y + ny)}Q${f(cx + nx * 0.9)} ${f(cy + ny * 0.9)} ${tx} ${ty}Q${f(cx - nx * 0.9)} ${f(cy - ny * 0.9)} ${f(x - nx)} ${f(y - ny)}`,
    line,
    a,
  );
}
const locks = (list, fill, line, a) => list.map((k) => lock(k, fill, line, a)).join('');
/* Glanzlinie in der Mitte einer Strähne */
const shine = (list, color, w = 1.4) =>
  list
    .map(([x, y, cx, cy, tx, ty]) =>
      l(
        color,
        w,
        `M${(x + cx) / 2} ${(y + cy) / 2}Q${cx} ${cy} ${(cx + tx) / 2} ${(cy + ty) / 2}`,
        'opacity=".75"',
      ),
    )
    .join('');

const HEAD =
  'M-25 -18C-27 -8 -26 -2 -25 4C-25 12 -22 20 -17 27L-9 37Q-5 40 0 38L15 28C22 22 25 14 27 2C31 -40 -22 -44 -25 -18Z';
const JAW =
  'M-26 -18C-28 -8 -27 -2 -27 5C-27 14 -26 21 -22 29L-14 38Q-7 42 3 40L18 32C24 26 27 14 28 2C32 -40 -23 -44 -26 -18Z';
const CAP = 'M-28 -2C-36 -26 -22 -49 4 -49C32 -48 40 -22 32 8L27 -6C20 -26 -16 -26 -26 -8Z';
const RING =
  'M-23 -25Q-10 -37 5 -37Q20 -37 30 -23L25 -27L21 -21L16 -29L10 -23L4 -31L-3 -23L-8 -29L-14 -21L-17 -27Z';

/* Gesicht: skin, sh (Schatten), eye, eye2 (heller Irisrand), brow, mouth, lip,
   man (kantiger Kiefer), fem (Lippen), dark, old */
function face(o, stage) {
  const id = `ey${serial++}`,
    glow = stage > 1;
  const white = 'M-8 1.5C-6 -3.5 0 -5.5 4 -4.8C7.5 -4 9 -1 8.5 2.5C6 5.5 0 6.4 -4.5 4.6Z';
  const eye = (x, y, sx) =>
    at(
      `translate(${x} ${y}) scale(${sx} 1)`,
      `<clipPath id="${id}${sx > 0 ? 'r' : 'l'}"><path d="${white}"/></clipPath>` +
        p(o.dark ? '#cfc6cc' : '#f7f2f4', white, 0) +
        `<g clip-path="url(#${id}${sx > 0 ? 'r' : 'l'})"><ellipse cx="0.8" cy="0.2" rx="4.7" ry="5.8" style="fill:${glow ? o.eye2 : o.eye}"/><path d="M-4 1.6Q1 6.4 5.6 1.6V7H-4Z" style="fill:${glow ? '#fff' : o.eye2}"${glow ? ' opacity=".7"' : ''}/>${
          glow
            ? `<ellipse cx="0.8" cy="0" rx="1.3" ry="3.2" fill="#0c070c"/>`
            : `<ellipse cx="0.8" cy="0" rx="1.7" ry="2.9" fill="#0c070c"/>`
        }<path d="M-9 -7H10V-2.6Q0 -4 -9 1Z" fill="#1a0f1a" opacity=".45"/></g>` +
        c('#fff', sx > 0 ? -1.4 : 2.6, -1.8, 1.25) +
        p(
          LN,
          'M-10 2.6C-7.6 -4 -2 -7.4 4 -7C8 -6.6 10 -4.6 13 -5.4C11.4 -2.4 10 -1.4 9 1.4C8 -2 5.4 -4.2 2 -4.3C-3 -4.4 -6.6 -1 -10 2.6Z',
          0,
        ) +
        l(LN, 0.9, 'M-4 5.4Q1 7 7.6 4.4') +
        l(o.sh, 1, 'M-7 -5.4Q0 -11 9 -8.4'),
    );
  const brow = (x, y, sx) =>
    at(`translate(${x} ${y}) scale(${sx} 1)`, p(o.brow, 'M-9 2.6Q-2 -3.4 13 -7Q2 0 -8.4 5.2Z', 0.5));
  const mouths = {
    set: l(LN, 1.5, 'M-13 27.4Q-7 26 0 27.6'),
    down: l(LN, 1.5, 'M-13 28.6Q-7 25.4 0 28.4'),
  };
  return (
    p(o.skin, 'M25 -2Q34 -8 33 3Q31 14 24 14Z') +
    l(o.sh, 1.2, 'M28 1Q31 4 26 9') +
    p(o.skin, o.man ? JAW : HEAD) +
    p(o.sh, 'M27 2C25 14 22 22 15 28L0 38Q-3 39.4 -6 38.6Q8 31 12 20Q18 14 18 2Q20 -10 16 -22L28 -20Z', 0) +
    p(o.sh, 'M-26 -4L-20 -6L-14 1L-9 -5L-1 2L6 -4L14 3L20 -3L28 3V-26H-26Z', 0) +
    p('#fff4ea', 'M-23 9Q-20 13 -17 11Q-19 16 -21 18Q-23 14 -23 9Z', 0, 'opacity=".28"') +
    (glow
      ? c(o.eye2, 9, 4, 12, 0, 'opacity=".13"') +
        c(o.eye2, 9, 4, 8.5, 0, 'opacity=".2"') +
        c(o.eye2, -16, 4, 9.5, 0, 'opacity=".13"') +
        c(o.eye2, -16, 4, 7, 0, 'opacity=".2"')
      : '') +
    (o.man
      ? at('translate(9 3.5) scale(.9 .78) translate(-9 -4)', eye(9, 4, 1)) +
        at('translate(-16.5 3.5) scale(.9 .78) translate(16.5 -4)', eye(-16.5, 4, -0.74))
      : eye(9, 4, 1) + eye(-16.5, 4, -0.74)) +
    (o.man
      ? at('translate(0 -1) scale(1 1.25)', brow(9, -5.6, 1.04) + brow(-16.5, -5.6, -0.8)) +
        l(o.sh, 1.6, 'M-20 16L-16 26M20 14L14 26')
      : brow(9, -8, 1) + brow(-16.5, -8, -0.76)) +
    p(o.sh, 'M-7.4 7L-12.2 17L-7 19Q-5 16.4 -6.6 13Z', 0) +
    l('#fff4ea', 1.1, 'M-10.6 9L-13 15.4', 'opacity=".45"') +
    l(LN, 1, 'M-12.8 16.6L-9.6 18.8') +
    (o.fem
      ? p(
          o.lip || `color-mix(in srgb,${o.sh} 60%,#a8324a)`,
          'M-12.4 27.4Q-9.6 25.6 -6.8 26.4Q-3.6 25.6 -0.4 27.4Q-6.4 31.4 -12.4 27.4Z',
          0,
          'opacity=".75"',
        )
      : '') +
    mouths[o.mouth] +
    l(o.sh, 1.4, 'M-9 32.4Q-6 33.4 -3 32.2') +
    (o.old ? l(o.sh, 1.3, 'M-20 13Q-19 18 -16 21M12 14Q9 18 5 20M-22 10L-26 9M20 8L24 7') : '')
  );
}

/* ---------- Verwandlung hinter der Figur ---------- */
export function power(stage) {
  const hi = 'color-mix(in srgb,var(--f) 40%,#fff)',
    lo = 'color-mix(in srgb,var(--f) 82%,#fff)',
    core = '#0a060d';
  const flames = (n, spread, height, fill, w, seed, a) =>
    each(n, (i) => {
      const t = (i / (n - 1)) * 2 - 1,
        h = height * (1 - Math.abs(t) ** 1.7 * 0.62) * (0.82 + noise(i + seed) * 0.36),
        x = t * spread;
      return lock(
        [
          x,
          130,
          x * 1.16 + (noise(i * 3 + seed) - 0.5) * 30,
          130 - h * 0.55,
          x * 0.86 + (noise(i * 5 + seed) - 0.5) * 34,
          130 - h,
          w,
        ],
        fill,
        0,
        a,
      );
    });
  let s = '';
  if (stage > 2)
    s += both(
      each(8, (i) => {
        const a = (-78 + i * 17) * (Math.PI / 180),
          n = 176 - Math.abs(i - 2) * 15;
        const x = Math.cos(a) * n + 16,
          y = Math.sin(a) * n + 40;
        return (
          lock([30, 54, x * 0.6, y * 0.62 - 14, x, y, 26], i % 2 ? '#160d1a' : '#251429', 1) +
          l(lo, 1.2, `M40 48Q${x * 0.6} ${y * 0.62 - 12} ${x * 0.94} ${y * 0.95}`, 'opacity=".8"')
        );
      }),
    );
  if (stage > 0)
    s += `<g class="au">${flames(15, 104, 236, lo, 34, 2, 'opacity=".55"')}${flames(13, 88, 206, hi, 30, 11, 'opacity=".8"')}${flames(11, 72, 176, core, 32, 23, 'opacity=".92"')}</g>`;
  if (stage > 1)
    s +=
      `<g fill="none"><circle cy="-6" r="66" style="stroke:var(--f)" stroke-width="7" stroke-dasharray="58 11"/><circle cy="-6" r="66" stroke="#fff" stroke-width="1.6" stroke-dasharray="58 11"/><circle cy="-6" r="76" style="stroke:${hi}" stroke-width="1.6" stroke-dasharray="3 7"/></g>` +
      each(6, (i) => at(`rotate(${i * 60 + 28} 0 -6)`, p('#fff', 'M0 -84L3 -72L0 -60L-3 -72Z', 0)));
  return s;
}
/* Funken und Blitze vor der Figur */
export const powerFront = (stage) =>
  (stage > 0
    ? each(16, (i) => {
        const x = (noise(i + 4) - 0.5) * 250,
          y = noise(i + 31) * 190 - 90,
          s = 1.5 + noise(i + 60) * 4;
        return Math.abs(x) < 46
          ? ''
          : p(
              '#fff',
              `M${x} ${y - s * 1.8}L${x + s * 0.5} ${y}L${x} ${y + s * 1.8}L${x - s * 0.5} ${y}Z`,
              0,
              'opacity=".9"',
            );
      })
    : '') +
  (stage > 1
    ? both(
        l('#fff', 1.7, 'M96 -70L80 -46L90 -44L70 -14L76 -12L64 6M122 14L104 32L114 35L96 62') +
          l('var(--f)', 4, 'M96 -70L80 -46L90 -44L70 -14', 'opacity=".35"'),
      )
    : '');

/* ---------- Körper ---------- */
/* Jede Form gibt es schlank und massig; die Stufe mischt beide. o = Außenkante, i = Innenkante, s = Schatten, h = Licht */
const mixPath = (a, b, m) => {
  const to = b.match(/-?\d+(\.\d+)?/g);
  let i = 0;
  return a.replace(/-?\d+(\.\d+)?/g, (v) => +(+v + (to[i++] - v) * m).toFixed(1));
};
const SHAPES = {
  trunk: {
    o: [
      'M50 72C58 84 56 100 52 116C49 132 45 150 44 166C44 180 45 192 46 206',
      'M70 68C84 88 82 108 72 128C63 146 54 156 52 170C52 184 54 194 55 206',
    ],
    s: [
      'M52 70C53 90 45 106 41 120C37 134 33 150 32 166V206H90V60Z',
      'M74 70C75 92 67 112 57 130C49 146 41 158 39 170V206H120V60Z',
    ],
    rib: [
      'M44 119L30 126L41 129ZM41 131L28 138L38 141ZM37 143L26 149L35 153Z',
      'M62 130L41 140L58 145ZM55 145L37 154L51 159ZM48 159L33 167L46 171Z',
    ],
  },
  trunkF: {
    o: [
      'M42 74C48 86 47 100 42 114C38 130 33 142 32 156C32 172 40 188 44 206',
      'M54 71C64 86 62 104 55 119C48 135 41 146 40 158C40 174 47 190 50 206',
    ],
    s: [
      'M44 72C42 92 36 108 32 122C27 136 23 146 22 158C23 174 30 190 34 206H90V60Z',
      'M57 70C55 94 48 112 42 126C35 140 29 148 28 160C29 176 36 190 40 206H100V60Z',
    ],
    rib: [
      'M36 138L25 143L33 146ZM33 148L23 153L31 156ZM31 158L22 162L30 165Z',
      'M46 138L31 145L42 149ZM41 150L28 156L37 160ZM37 162L26 167L36 171Z',
    ],
  },
  neck: {
    o: ['M18 18C18 40 20 50 28 57C38 63 48 66 56 70', 'M27 18C27 36 32 44 46 50C60 56 72 60 82 64'],
    s: [
      'M30 58C40 64 50 67 60 71V90H40C40 76 36 66 24 56Z',
      'M48 51C62 57 74 61 86 65V90H62C62 74 54 62 38 50Z',
    ],
  },
  neckF: {
    o: ['M12 18C12 44 14 54 22 60C30 66 40 69 48 72', 'M17 18C17 42 21 50 32 57C42 63 53 66 62 70'],
    s: [
      'M24 61C32 67 42 70 52 73V90H34C34 76 30 68 18 60Z',
      'M34 58C44 64 55 67 66 71V90H46C46 74 40 66 26 57Z',
    ],
  },
  pec: {
    s: [
      'M-1 112C6 117 22 119 36 113C48 106 52 94 46 82C46 96 40 104 30 107C18 110 6 109 -1 105Z',
      'M-1 122C8 131 32 134 52 126C70 116 77 96 66 78C67 98 59 110 45 116C28 121 8 119 -1 112Z',
    ],
    o: ['M0 112C6 117 22 119 36 113C46 107 50 98 49 90', 'M0 122C8 131 32 134 52 126C68 117 74 102 71 90'],
    h: ['M8 90C18 82 30 81 40 85C30 86 18 88 8 90Z', 'M10 90C26 76 46 75 61 82C46 83 26 86 10 90Z'],
  },
  upper: {
    o: ['M14 -4C19 18 18 38 13 54C12 62 11 68 11 78', 'M24 -6C32 18 34 40 25 57C19 65 16 71 15 80'],
    i: [
      '-11 78C-12 66 -15 56 -16 42C-17 26 -15 12 -13 -4',
      '-15 80C-17 68 -28 58 -30 40C-31 22 -25 10 -21 -6',
    ],
    s: ['M6 -6C11 14 11 36 5 54C4 62 4 68 4 82H40V-10Z', 'M12 -8C21 16 21 38 10 57C7 64 6 70 6 84H60V-10Z'],
    b: ['M-18 47C-10 57 -4 60 5 57C1 65 -7 69 -16 65Z', 'M-33 47C-21 61 -8 65 8 60C3 71 -12 76 -27 69Z'],
    h: [
      'M-10 24C-13 33 -12 41 -7 47C-4 40 -5 31 -10 24Z',
      'M-21 22C-25 33 -22 45 -14 52C-9 43 -12 31 -21 22Z',
    ],
  },
  fore: {
    o: ['M10 -6C15 10 14 28 9 44L7 74', 'M17 -8C28 10 26 32 14 50L10 74'],
    i: ['-7 74L-8 44C-14 26 -15 10 -10 -6', '-10 74L-12 50C-24 32 -26 12 -17 -8'],
    s: ['M3 -14C8 10 6 30 2 46L2 76H40V-14Z', 'M5 -16C14 12 11 34 3 52L3 76H50V-16Z'],
    b: ['M-6 2C-9 18 -8 32 -4 46', 'M-11 2C-17 20 -13 38 -6 54'],
    h: ['M-11 6C-13 16 -12 26 -9 34C-8 24 -8 14 -11 6Z', 'M-19 4C-23 16 -20 30 -15 39C-13 28 -14 14 -19 4Z'],
  },
  delt: {
    o: ['M-22 -12C-12 -24 10 -23 18 -8C24 6 20 24 12 38', 'M-36 -18C-20 -38 18 -36 31 -12C40 8 34 36 19 54'],
    skin: [
      'M-13.9 -18C-3 -22.9 11.8 -19.7 18 -8C24 6 20 24 12 38',
      'M-22.8 -28C-4.5 -36.1 20.9 -30.7 31 -12C40 8 34 36 19 54',
    ],
    seam: ['M12 38C2 34 -8 24 -13 12', 'M19 54C6 48 -12 32 -22 14'],
    i: ['12 38C2 34 -8 24 -13 12C-17 4 -20 -4 -22 -12', '19 54C6 48 -12 32 -22 14C-28 4 -33 -8 -36 -18'],
    s: [
      'M12 -24C16 -6 13 12 1 26C-3 27 -6 25 -9 21L12 46H50V-24Z',
      'M20 -38C27 -10 22 18 3 38C-3 39 -9 35 -14 29L20 62H70V-38Z',
    ],
    b: ['M-9 -10C-4 2 -3 12 -4 21M5 -12C9 0 8 12 4 22', 'M-17 -16C-9 0 -6 16 -8 30M6 -20C13 -2 12 16 5 32'],
    h: [
      'M-13 -14C-5 -20 5 -19 11 -13C4 -14 -5 -13 -13 -14Z',
      'M-24 -20C-12 -31 8 -31 19 -20C7 -23 -10 -21 -24 -20Z',
    ],
  },
};
/* Maße einer Figur: sx/sy = Schultergelenk, k = Dicke der Arme; sw, n, lat, wa helfen beim Ankleiden */
function build(stage, fem) {
  const m = [0, 0.36, 0.7, 1][stage],
    g = fem ? m * 0.7 : m;
  const d = fem
    ? {
        sx: 47 + 14 * m,
        sy: 80,
        k: 0.8,
        sw: 54 + 19 * m,
        n: 12 + 5 * m,
        lat: 39 + 13 * m,
        wa: 38 + 6 * m,
        belt: 40 + 6 * m,
      }
    : {
        sx: 58 + 26 * m,
        sy: 80 + 2 * m,
        k: 1,
        sw: 69 + 36 * m,
        n: 18 + 9 * m,
        lat: 48 + 23 * m,
        wa: 45 + 8 * m,
        belt: 46 + 8 * m,
      };
  const get = (part, side) => {
    const s = SHAPES[(part === 'trunk' || part === 'neck') && fem ? part + 'F' : part][side];
    return mixPath(s[0], s[1], part === 'trunk' || part === 'neck' ? m : g);
  };
  return Object.assign(d, {
    m,
    g,
    fem,
    get,
    trunk: `M-1 58L${get('trunk', 'o').slice(1)}H-1Z`,
    neck: `M-1 18L${get('neck', 'o').slice(1)}V92H-1Z`,
  });
}
const path = (parts, ...v) =>
  String.raw({ raw: parts }, ...v.map((x) => (typeof x === 'number' ? +x.toFixed(1) : x)));
const deep = (sh) => `color-mix(in srgb,${sh} 62%,#150a18)`;
const light = (skin) => `color-mix(in srgb,${skin} 62%,#fff4ea)`;
const RIM = 'color-mix(in srgb,var(--f) 38%,#fff)';
const NIGHT = '#0c0614';

/* Form mit Innenzeichnung: Alles in inner bleibt innerhalb der Kontur, Linien liegen obenauf */
function form(fill, d, inner, line = d, o = {}) {
  const id = `bf${serial++}`;
  return (
    `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">` +
    p(fill, d, 0) +
    inner +
    (o.dark ? p(NIGHT, d, 0, `opacity="${o.dark}"`) : '') +
    (o.rim ? l(RIM, 5, o.rim, 'opacity=".75"') : '') +
    '</g>' +
    (line ? l(LN, o.w || 1.6, line) : '')
  );
}
/* Schneidet Kleidung auf den Oberkörper zu; s = Weite des Stoffs */
function onTorso(d, inner, s = 1) {
  const id = `ct${serial++}`,
    half = (x) =>
      `<path d="${d.trunk}" transform="scale(${x * s} 1)"/><path d="${d.neck}" transform="scale(${x} 1)"/>`;
  return `<clipPath id="${id}">${half(1)}${half(-1)}</clipPath><g clip-path="url(#${id})">${inner}</g>`;
}
/* Rechte Körperseite liegt etwas im Schatten */
const HALF = 'M20 30C6 80 26 112 13 142C8 170 15 190 10 206H200V30Z';

/* Rumpf mit Hals; Muskeln zeichnen sich mit jeder Stufe deutlicher ab */
function torso(d, skin, sh) {
  const { m, g, fem, n } = d,
    dp = deep(sh),
    hi = light(skin),
    top = 128 + (fem ? 8 : 6) * m,
    row = 15 + 1.5 * m,
    w = (fem ? 14 : 17) + 6 * m;
  const abs = each(4, (i) => {
    const y = top + (i + 1) * row;
    return (
      p(
        hi,
        path`M4 ${y - row + 4}Q${w * 0.5} ${y - row + 2} ${w - 4} ${y - row + 2}Q${w - 1} ${y - row / 2} ${w - 4} ${y - 7}Q${w * 0.5} ${y - 4} 4 ${y - 4}Z`,
        0,
        `opacity="${0.1 + 0.16 * m}"`,
      ) + l(sh, 1.5 + 0.9 * m, path`M2 ${y}Q${w * 0.6} ${y + 1} ${w} ${y - 5}`, `opacity="${0.6 + 0.4 * m}"`)
    );
  });
  const inner =
    p(sh, d.get('trunk', 's'), 0) +
    p(sh, d.get('trunk', 'rib'), 0) +
    abs +
    l(
      sh,
      1.2 + 0.6 * m,
      path`M${w + 1} ${top - 2}C${w + 5} ${top + 20} ${w + 3} ${top + 44} ${w - 5} 206`,
      `opacity="${0.55 + 0.45 * m}"`,
    ) +
    l(sh, 1.5, path`M${d.wa - 6} 168Q${d.wa - 16} 186 ${d.wa - 24} 206`) +
    (fem
      ? ''
      : p(sh, d.get('pec', 's'), 0) +
        p(hi, d.get('pec', 'h'), 0, 'opacity=".55"') +
        l(dp, 1.3 + 0.5 * m, d.get('pec', 'o')));
  const nk =
    p(sh, d.get('neck', 's'), 0) +
    p(dp, path`M-1 14H40V24C${n + 8} 44 ${n - 4} 60 -1 62Z`, 0, 'opacity=".8"') +
    l(sh, 1.4 + 0.6 * m, path`M${n - 2} 44Q${n - 6} 62 3 75`) +
    l(dp, 1.3, path`M5 77Q${18 + 8 * g} 69 ${d.sx - 12} ${75 - 3 * m}`) +
    p(hi, path`M7 82Q${20 + 8 * g} 73 ${d.sx - 14} ${79 - 3 * m}Q${22 + 8 * g} 78 7 86Z`, 0, 'opacity=".4"');
  const half = (x) =>
    at(
      `scale(${x} 1)`,
      form(skin, d.trunk, inner, d.get('trunk', 'o'), { rim: d.get('trunk', 'o') }) +
        form(skin, d.neck, nk, d.get('neck', 'o')),
    );
  return (
    half(-1) +
    half(1) +
    onTorso(d, p(NIGHT, HALF, 0, 'opacity=".16"')) +
    l(dp, 1.4 + 0.5 * m, path`M0 ${fem ? 132 : 84}V206`) +
    (m === 1 && !fem ? l(sh, 1.2, 'M24 28q3 8 -1 15M-22 34q-3 6 0 12', 'opacity=".9"') : '')
  );
}

/* Winkel von Ober- und Unterarm je Haltung */
const bend = (d, pose) =>
  ({ down: [-8 - 7 * d.m, 1 - 4 * d.m], up: [-27 - 3 * d.m, -170], hip: [-39 - 3 * d.m, 47 + 6 * d.m] })[
    pose
  ];
const LONG = 73;
function joints(d, pose) {
  const [a, b] = bend(d, pose),
    r = Math.PI / 180,
    ex = d.sx - Math.sin(a * r) * LONG,
    ey = d.sy + Math.cos(a * r) * LONG;
  return { a, b, ex, ey, x: ex - Math.sin(b * r) * 85, y: ey + Math.cos(b * r) * 85 };
}
/* Mitte der Faust, side = -1 links im Bild, 1 rechts */
const hand = (d, pose, side) => {
  const j = joints(d, pose);
  return [side * j.x, j.y];
};
/* wear: cloth [Stoff, Schatten], torn, brace [Farbe, Rand], bare (Schulter ohne Stoff daneben), mark (Zeichnung am Oberarm) */
function arm(d, skin, sh, pose, side, wear = {}) {
  const j = joints(d, pose),
    { g } = d,
    G = (part, k) => d.get(part, k),
    dark = side > 0 ? 0.16 : 0,
    dp = deep(sh),
    hi = light(skin),
    up = pose === 'up';
  const cloth = wear.cloth,
    full = cloth && !wear.torn,
    outline = (part) => `${G(part, 'o')}L${G(part, 'i')}Z`,
    edges = (part) => `${G(part, 'o')}M${G(part, 'i')}`;
  const folds = (part) =>
    p(cloth[1], G(part, 's'), 0) +
    l(
      NIGHT,
      1.2,
      part === 'delt'
        ? 'M-10 -8Q0 6 10 4M-14 2Q-2 18 8 18'
        : 'M-14 30Q0 38 14 30M-14 46Q-2 56 14 46M-12 62Q0 70 12 60',
      'opacity=".45"',
    );
  const jag = 44 + 12 * g;
  const upper = form(
    full ? cloth[0] : skin,
    outline('upper'),
    full
      ? folds('upper')
      : p(sh, G('upper', 's'), 0) +
          p(sh, G('upper', 'b'), 0) +
          p(hi, G('upper', 'h'), 0, 'opacity=".5"') +
          l(
            dp,
            1 + 0.5 * g,
            path`M${2 + 4 * g} ${40 + 10 * g}Q${7 + 5 * g} ${52 + 8 * g} ${3 + 2 * g} ${62 + 8 * g}`,
          ) +
          (wear.mark || '') +
          (d.m === 1 && !d.fem ? l(sh, 1.3, 'M-14 44q4 6 1 12t4 12') : '') +
          (cloth
            ? p(
                cloth[0],
                `M-60 -20H60V${jag - 6}L22 ${jag + 8}L13 ${jag - 4}L5 ${jag + 12}L-4 ${jag - 2}L-13 ${jag + 9}L-20 ${jag - 6}L-60 ${jag}Z`,
                1.3,
              ) + p(cloth[1], `M${7 + 5 * g} -20H60V${jag - 6}L22 ${jag + 7}L13 ${jag - 5}Z`, 0)
            : ''),
    edges('upper'),
    { dark, rim: G('upper', 'o') },
  );
  const forePath = `${G('fore', 'o')}L${G('fore', 'i')}Q0 -16 ${G('fore', 'o').slice(1).split('C')[0]}Z`;
  const cuff = 26 + 4 * g;
  const fore = form(
    full ? cloth[0] : skin,
    forePath,
    full
      ? p(cloth[1], G('fore', 's'), 0) +
          l(NIGHT, 1.2, 'M-14 8Q0 16 14 8M-12 26Q0 34 12 24', 'opacity=".45"') +
          p(cloth[1], 'M-30 60H30V80H-30Z', 1.3)
      : p(sh, G('fore', 's'), 0) +
          p(hi, G('fore', 'h'), 0, 'opacity=".45"') +
          l(sh, 1.2 + 0.5 * g, G('fore', 'b')) +
          (wear.brace
            ? p(wear.brace[0], `M-40 ${cuff}Q0 ${cuff + 9} 40 ${cuff}V80H-40Z`, 1.4) +
              p(NIGHT, `M4 ${cuff + 5}Q22 ${cuff + 4} 40 ${cuff + 1}V80H4Z`, 0, 'opacity=".35"') +
              l(wear.brace[1], 2, `M-40 ${cuff + 4}Q0 ${cuff + 13} 40 ${cuff + 4}M-40 66Q0 73 40 66`) +
              l(
                wear.brace[1],
                1.2,
                `M-6 ${cuff + 15}L6 ${cuff + 26}M6 ${cuff + 15}L-6 ${cuff + 26}`,
                'opacity=".8"',
              )
            : ''),
    up ? forePath : `${G('fore', 'o')}M${G('fore', 'i')}`,
    { dark, rim: G('fore', 'o') },
  );
  const bare = !cloth && wear.bare ? 'skin' : 'o'; // skin = weicher Übergang zum Nacken
  const cap =
    form(
      cloth ? cloth[0] : skin,
      outline('delt'),
      cloth
        ? l(NIGHT, 1.2, 'M-8 -12Q4 0 14 -4M-8 4Q4 14 16 10', 'opacity=".45"')
        : p(sh, G('delt', 's'), 0) +
            l(sh, 1.1 + 0.6 * g, G('delt', 'b')) +
            p(hi, G('delt', 'h'), 0, 'opacity=".6"'),
      G('delt', bare),
      { dark, rim: cloth ? '' : G('delt', bare) },
    ) + (cloth ? '' : l(dp, 1.2 + 0.4 * g, G('delt', 'seam')));
  const k = d.k;
  return at(
    `scale(${side} 1)`,
    at(path`translate(${d.sx} ${d.sy}) rotate(${j.a}) scale(${k} 1)`, upper) +
      at(path`translate(${j.ex} ${j.ey}) rotate(${j.b}) scale(${up ? -k : k} 1)`, fore) +
      at(path`translate(${d.sx} ${d.sy}) rotate(${j.a * 0.4}) scale(${k} ${d.fem ? 0.92 : 1})`, cap),
  );
}
/* Faust, wird nach dem gehaltenen Gegenstand gezeichnet */
function grip(d, skin, sh, pose, side) {
  const j = joints(d, pose),
    k = (d.fem ? 0.86 : 1) + 0.2 * d.g,
    dp = deep(sh);
  const fingers = each(
    4,
    (i) =>
      `<rect x="${-11.6 + i * 5.8}" y="${6.5 + (i === 0 || i === 3 ? 0.8 : 0)}" width="5.8" height="${i === 0 || i === 3 ? 13 : 14.5}" rx="2.7" style="fill:${skin}" stroke="${LN}" stroke-width="1.1"/>`,
  );
  return at(
    `scale(${side} 1)`,
    at(
      path`translate(${j.ex} ${j.ey}) rotate(${j.b}) translate(0 72) scale(${pose === 'up' ? -k : k} ${k})`,
      p(skin, 'M-8 -3L-11.5 6C-13 13 -12 19 -8 21H8C12 19 13 13 11.5 6L8 -3Z', 1.5) +
        p(sh, 'M3 -2L7 -2L11 6V8H0Z', 0) +
        fingers +
        l(dp, 1, 'M-10 12.5H-7M-4.4 12.5H-1.4M1.4 12.5H4.4M7.2 12.5H10') +
        p(skin, 'M-11.6 3C-6 -0.5 3 0.5 7 4C9 7.5 6 9.8 1 9.2C-4 8.6 -8 10 -11.6 9.5Z', 1.2) +
        p(NIGHT, 'M4 -3H8L12 6C13 13 12 19 8 21H4Q8 10 4 -3Z', 0, 'opacity=".22"') +
        (side > 0
          ? p(NIGHT, 'M-8 -3L-11.5 6C-13 13 -12 19 -8 21H8C12 19 13 13 11.5 6L8 -3Z', 0, 'opacity=".14"')
          : ''),
    ),
  );
}
const arms = (d, skin, sh, pose, wear = {}) =>
  arm(d, skin, sh, pose.l, -1, wear.l || wear) + arm(d, skin, sh, pose.r, 1, wear.r || wear);
const grips = (d, skin, sh, pose) => grip(d, skin, sh, pose.l, -1) + grip(d, skin, sh, pose.r, 1);
/* Zeichnung im Koordinatensystem der Schulter, wächst mit */
const shoulders = (d, s) =>
  both(at(path`translate(${d.sx} ${d.sy}) scale(${(d.fem ? 0.82 : 1) + 0.42 * d.g})`, s));

/* ---------- Kleidung ---------- */
/* Offene Weste mit Revers; open = halbe Breite des Spalts */
function vest(d, fill, shade, trim, open = 20, lapel = shade) {
  const { n, m, lat, wa, fem } = d,
    o = open + 6 * m;
  const edge = path`M${n + 3} 50C${o + 14} 78 ${o + 5} 108 ${o} 140C${o - 3} 165 ${o - 4} 185 ${o - 5} 208`;
  const side = (x) =>
    at(
      `scale(${x} 1)`,
      p(fill, path`${edge}H200V30H${n + 3}Z`, 0) +
        at('scale(1.05 1)', p(shade, d.get('trunk', 's'), 0)) +
        l(
          NIGHT,
          1.3,
          path`M${lat - 4} 112Q${wa} 146 ${wa - 6} 200M${lat - 14} 122Q${wa - 10} 150 ${wa - 13} 196M${o + 6} 150Q${wa - 8} 160 ${wa + 2} 154`,
          'opacity=".45"',
        ) +
        p(
          lapel,
          path`M${n + 2} 48L${n + 20 + 8 * m} 58L${o + (fem ? 20 : 25) + 6 * m} 92L${o + 14 + 3 * m} 95L${o + (fem ? 10 : 13) + 2 * m} 128L${o + 1} 140C${o + 5} 108 ${o + 14} 78 ${n + 2} 48Z`,
          1.3,
        ) +
        l(LN, 4.2, edge) +
        l(trim, 2.2, edge),
    );
  const out = d.get('trunk', 'o');
  const wide = d.fem ? 1.16 : 1.05;
  return (
    onTorso(d, side(-1) + side(1) + p(NIGHT, HALF, 0, 'opacity=".18"'), wide) +
    both(at(`scale(${wide} 1)`, l(LN, 1.6, out)))
  );
}
/* Festes Sporttop der Kämpferinnen */
function top(d, fill, shade, trim) {
  const { m, n, sx } = d,
    y = 134 + 7 * m,
    a = 40 + 10 * m;
  const neck = path`M0 ${92 + 3 * m}C${n * 0.8} ${91 + 3 * m} ${n + 5} 78 ${n + 7} 58`;
  const side = (x) =>
    at(
      `scale(${x} 1)`,
      p(
        fill,
        path`${neck}L${n + 18 + 2 * m} 62C${n + 20 + 3 * m} 78 ${sx - 10} 88 ${sx + 20} 98V${y - 3}Q20 ${y + 3} 0 ${y + 3}Z`,
        0,
      ) +
        p(
          shade,
          path`M3 ${112 + 5 * m}C10 ${126 + 6 * m} 32 ${127 + 7 * m} ${a} ${110 + 5 * m}C${a + 4} ${102 + 4 * m} ${a + 4} 94 ${a + 2} 88L${a + 40} 88V${y + 6}H0V${113 + 5 * m}Z`,
          0,
        ) +
        l(
          NIGHT,
          1.2,
          path`M8 ${98 + 3 * m}Q18 ${104 + 4 * m} 24 ${101 + 4 * m}M6 ${128 + 6 * m}Q18 ${131 + 6 * m} 30 ${127 + 6 * m}`,
          'opacity=".4"',
        ) +
        l(LN, 4, path`${neck}M0 ${y}Q20 ${y} ${sx + 10} ${y - 6}`) +
        l(trim, 2.2, path`${neck}M0 ${y}Q20 ${y} ${sx + 10} ${y - 6}`) +
        l(LN, 1.4, path`M${n + 18 + 2 * m} 62C${n + 20 + 3 * m} 78 ${sx - 10} 88 ${sx + 20} 98`),
    );
  return onTorso(
    d,
    side(-1) + side(1) + p(NIGHT, path`M14 60C8 90 22 110 14 ${y + 4}H200V60Z`, 0, 'opacity=".2"'),
    1.02,
  );
}
/* Gurt schräg über die Brust, mit Naht und Schnalle */
function strap(d, color, stitch, w = 9) {
  const z = path`M${-d.sx + 2} 58Q-4 112 ${d.wa + 14} 172`,
    x = (d.wa - d.sx + 8) / 4;
  return onTorso(
    d,
    l(LN, w + 3, z) +
      l(color, w, z) +
      l(stitch, 0.9, z, 'stroke-dasharray="4 3" opacity=".8"') +
      at(
        path`translate(${x} 113.5) rotate(45)`,
        p(stitch, 'M-8 -8H8V8H-8Z', 1.4) + p(color, 'M-4.5 -4.5H4.5V4.5H-4.5Z', 1) + l(LN, 1.6, 'M-4 0H6'),
      ),
    1.05,
  );
}
/* Gürtel mit Hosenbund */
function belt(d, color, buckle, pants = NIGHT) {
  const b = d.belt + 2;
  return (
    p(pants, path`M${-b} 186Q0 196 ${b} 186L${b + 4} 210H${-b - 4}Z`) +
    p(color, path`M${-b} 172Q0 182 ${b} 172L${b + 1} 188Q0 199 ${-b - 1} 188Z`, 1.5) +
    p('#ffffff', path`M${-b} 173Q0 183 ${b} 173V176Q0 186 ${-b} 176Z`, 0, 'opacity=".16"') +
    l(NIGHT, 1.2, path`M${-b + 14} 177L${-b + 14} 191M${b - 14} 177L${b - 14} 191`, 'opacity=".5"') +
    p(buckle, 'M-13 175Q0 178 13 175V194Q0 198 -13 194Z', 1.5) +
    p(color, 'M-7.5 181Q0 183 7.5 181V188.5Q0 191 -7.5 188.5Z', 1.1) +
    p('#fff', 'M-11 177Q0 180 11 177V179Q0 182 -11 179Z', 0, 'opacity=".5"')
  );
}
/* Kopf und Haar in eigener Größe */
const head = (d, ...parts) =>
  at(d.fem ? 'translate(-1 0) scale(1.1)' : 'translate(-1 -8) scale(1.17)', parts.join(''));
/* Deckt die Haarwurzeln am Scheitel ab */
const crown = (fill) =>
  p(fill, 'M-24 -28C-17 -45.5 -4 -47.8 5 -47.8C17 -47.5 27 -41 32 -29Q5 -39 -24 -28Z', 0);

export const HERO_ART = {
  /* Seraphe: schwarzes langes Haar, zerbrochener Eisenkranz, Krähenfedern */
  crow(s) {
    const d = build(s, 1),
      skin = '#e2d3d8',
      sh = '#8f7894',
      h = '#1d1828',
      hd = '#0b0811',
      hi = '#7a70a4',
      pose = { l: 'hip', r: 'down' };
    const back = [
        [-20, -20, -52, 40, -46, 132, 34],
        [22, -22, 60, 40, 54, 134, 38],
        [-22, 0, -60, 60, -74, 120, 18],
        [26, 0, 62, 50, 84, 116, 20],
        [26, -14, 74, 14, 96, 72, 14],
      ],
      bang = [
        [-2, -44, -26, -20, -27, 12, 13],
        [2, -45, -18, -18, -19, 2, 12],
        [6, -45, -6, -18, -8, 3, 12],
        [12, -44, 10, -18, 4, 1, 12],
        [18, -42, 24, -18, 17, 5, 12],
        [24, -36, 40, 4, 31, 66, 13],
        [-10, -42, -40, -4, -33, 62, 12],
      ];
    const feather = (x, y, a, k, f) =>
      at(
        `translate(${x} ${y}) rotate(${a}) scale(${k})`,
        p(f, 'M0 -4C12 8 13 34 1 58C-11 36 -12 10 0 -4Z', 1.1) +
          p('#ffffff', 'M0 0C-8 12 -9 32 0 54Z', 0, 'opacity=".09"') +
          l('#5d5578', 0.9, 'M0 2L1 52M1 16L7 22M1 26L7 32M1 18L-5 24M1 30L-5 36'),
      );
    const mantle =
      each(6, (i) => feather(-14 + i * 6, 4 + i * 3, 10 - i * 14, 0.8, i % 2 ? '#120e1b' : '#1e182b')) +
      each(5, (i) =>
        feather(-20 + i * 10, -22 + Math.abs(i - 2) * 2.5, 24 - i * 18, 0.68, i % 2 ? '#1a1526' : '#2a2239'),
      );
    const ringD = 'M-46 -52A64 64 0 0 1 34 -66M50 -56A64 64 0 0 1 66 4M-62 -30A64 64 0 0 0 -64 4';
    return (
      at(
        'translate(0 -8) scale(1.1)',
        `<g fill="none"><path d="${ringD}" stroke="${LN}" stroke-width="7"/><path d="${ringD}" stroke="#8a8294" stroke-width="4"/><path d="${ringD}" stroke="#c9c2d2" stroke-width="1"/></g>` +
          each(9, (i) =>
            at(
              `rotate(${-78 + i * 19.5} 0 -6)`,
              i === 6 ? '' : p('#8a8294', 'M-3.5 -66L0 -90L3.5 -66Z', 1.2),
            ),
          ),
      ) +
      head(d, locks(back, hd), shine(back, '#3d3557', 2)) +
      both(
        each(5, (i) =>
          feather(d.sw - 6 + i * 6, 78 + i * 15, -62 + i * 9, 1.2 + 0.2 * d.m, i % 2 ? '#191424' : '#0f0b17'),
        ),
      ) +
      torso(d, skin, sh) +
      top(d, '#2b2339', '#130e1d', '#a3263a') +
      p('#8a8294', 'M0 96L8 109L0 128L-8 109Z', 1.3) +
      p('var(--f)', 'M0 101L4.5 109L0 119L-4.5 109Z', 0) +
      belt(d, '#0f0b17', '#8a8294', '#1e182b') +
      arms(d, skin, sh, pose, { brace: ['#1e182b', '#a3263a'] }) +
      grips(d, '#1e182b', '#0b0811', pose) +
      shoulders(d, mantle) +
      head(
        d,
        face(
          {
            skin,
            sh,
            eye: '#5a0a18',
            eye2: '#ff3b52',
            brow: h,
            mouth: 'down',
            dark: 1,
            fem: 1,
            lip: '#8f2a40',
          },
          s,
        ),
        p('#a3263a', 'M9 12L10.5 24L8.5 27L7 24Z', 0),
        p(h, CAP),
        locks(bang, h),
        crown(h),
        p(hi, RING, 0, 'opacity=".5"'),
        shine(bang, hi, 1),
      )
    );
  },
  /* Morvan: aschweißes Haar, geborstene Krone, Glutrisse in der Haut */
  ash(s) {
    const d = build(s),
      skin = '#b8a29a',
      sh = '#66525a',
      h = '#c4b9b4',
      hd = '#5f5356',
      hi = '#fff7f0',
      ember = '#ff7a2a',
      pose = { l: 'down', r: 'down' };
    const back = [
        [-20, -14, -54, 30, -50, 92, 24],
        [24, -16, 60, 26, 58, 96, 28],
        [26, 0, 74, 36, 86, 82, 16],
        [-22, 2, -64, 38, -72, 78, 14],
      ],
      bang = [
        [-6, -40, -30, -14, -31, 34, 13],
        [2, -42, -20, -16, -20, 6, 12],
        [14, -42, 14, -16, 2, 6, 11],
        [22, -38, 40, -4, 31, 44, 14],
        [26, -34, 48, 2, 46, 34, 8],
      ];
    const crack = (z) => l('#ff4d12', 3.6, z, 'opacity=".45"') + l(ember, 1.6, z) + l('#ffe0a0', 0.7, z);
    const metal = (z, f = '#3d3640') => p(f, z, 1.5);
    const plate =
      metal('M-12 10L8 4L30 14L29 38L14 28L-3 34Z', '#272229') +
      l('#85787f', 1.1, 'M-10 12L8 6.5L28 16') +
      metal('M0 -30L13 -64L19 -22Z', '#4a424d') +
      p('#00000066', 'M13 -64L19 -22L10 -26Z', 0) +
      metal('M24 -18L58 -36L34 0Z', '#4a424d') +
      p('#00000066', 'M58 -36L34 0L30 -8Z', 0) +
      metal('M-28 -18L2 -34L31 -15L35 12L15 3L-3 14L-20 1Z') +
      p('#00000055', 'M2 -34L31 -15L35 12L15 3Z', 0) +
      l('#a89aa2', 1.3, 'M-26 -17L2 -31.5L29 -14') +
      c('#85787f', -14, -12, 1.8, 0.8) +
      c('#85787f', 22, -6, 1.8, 0.8) +
      crack('M-4 -26L4 -14L-2 -4L6 4');
    return (
      head(d, locks(back, hd), shine(back, h, 1.6)) +
      torso(d, skin, sh) +
      crack('M-34 90L-22 99L-26 112M-22 99L-10 97M20 94L30 106L26 118M-8 146L-2 158L-10 170') +
      (s > 1 ? crack('M10 150L18 164L12 178M-26 150L-20 164L-24 172') : '') +
      (s > 2 ? crack('M-50 86L-56 100L-50 112M44 84L54 94L50 106') : '') +
      strap(d, '#2c272d', '#85787f') +
      belt(d, '#2c272d', '#85787f', '#1a161c') +
      arms(d, skin, sh, pose, {
        bare: 1,
        brace: ['#3d3640', '#85787f'],
        mark: s > 0 ? crack('M-6 40L4 50L-4 60L2 72') : '',
      }) +
      grips(d, '#3d3640', '#1f1b22', pose) +
      shoulders(d, plate) +
      head(
        d,
        face(
          { skin, sh, eye: '#7a1f08', eye2: '#ff9a3c', brow: hd, mouth: 'set', dark: 1, old: 1, man: 1 },
          s,
        ),
        crack('M20 26L15 18L19 11L16 6M15 18L11 21'),
        p(h, CAP),
        locks(bang, h),
        crown(h),
        p(hi, RING, 0, 'opacity=".5"'),
        shine(bang, hi, 1),
        p(
          '#463d49',
          'M-34 -24L-40 -56L-26 -40L-20 -72L-8 -44L4 -84L14 -46L22 -58L25 -44L36 -54L38 -22Q2 -42 -34 -24Z',
          1.5,
        ),
        p('#1f1a21', 'M14 -46L22 -58L25 -44L36 -54L38 -22Q24 -31 8 -33Z', 0),
        l('#a89aa2', 1.2, 'M-33 -27Q2 -45 37 -25M-20 -68L-12 -44M4 -80L-4 -44'),
        crack('M-26 -30L-24 -40L-20 -48M10 -34L8 -46'),
        p('var(--f)', 'M-2 -48L4 -56L9 -47L3 -39Z'),
      )
    );
  },
  /* Ysra: Pelzkapuze, Eisaugen, Raureif, Eisspeer */
  frost(s) {
    const d = build(s, 1),
      skin = '#d6dbe7',
      sh = '#7683a2',
      h = '#d3e0ec',
      hd = '#6b84a0',
      hi = '#ffffff',
      fu = '#7189a0',
      fh = '#c9d9e7',
      pose = { l: 'hip', r: 'up' },
      [hx, hy] = hand(d, 'up', 1);
    const fur = Array.from({ length: 30 }, (_, i) => {
      const a = Math.PI * (0.72 + (i / 29) * 1.56),
        x = Math.cos(a),
        y = Math.sin(a),
        r = 60 + noise(i + 3) * 12;
      return [
        x * 40 + 2,
        y * 44 + 2,
        x * r * 0.9 + 2 + y * 5,
        y * r * 0.95 + 2 - x * 5,
        x * r + 2,
        y * r + 4,
        15,
      ];
    });
    const bang = [
        [-6, -36, -28, -10, -29, 44, 12],
        [0, -38, -18, -16, -18, 4, 12],
        [8, -38, 0, -16, -4, 2, 12],
        [15, -37, 18, -14, 12, 4, 12],
        [22, -32, 36, 0, 28, 50, 12],
      ],
      side = [
        [-14, -10, -40, 34, -34, 92, 20],
        [24, -8, 50, 34, 44, 96, 20],
      ];
    const pelt = (n, y, len, f) =>
      each(n, (i) => {
        const t = i / (n - 1),
          x = -25 + t * 46;
        return at(
          path`translate(${x} ${y + (t - 0.45) ** 2 * 34}) rotate(${24 - t * 78})`,
          lock([0, -5, 3, len * 0.45, -2, len + noise(i + n) * 8, 15], f) +
            l(fh, 1.2, `M-1 3Q2 ${len * 0.45} -1 ${len * 0.8}`, `opacity="${f === fu ? 0.8 : 0.35}"`),
        );
      });
    return (
      torso(d, skin, sh) +
      top(d, '#26394e', '#121e2c', '#8fd2f5') +
      belt(d, '#1a2838', '#8ba4bc', '#121e2c') +
      arms(d, skin, sh, pose, {
        brace: ['#26394e', '#8fd2f5'],
        mark: l('#f4fcff', 1.4, 'M-6 44l6 6l-2 8M2 50l5 -3', 'opacity=".9"'),
      }) +
      grip(d, skin, sh, 'hip', -1) +
      shoulders(d, pelt(9, -6, 36, '#566d84') + pelt(8, -20, 32, fu)) +
      l('#f4fcff', 1.3, 'M-14 150l6 5M16 158l-5 6', 'opacity=".8"') +
      head(
        d,
        p('#142130', 'M-46 48C-60 0 -46 -58 4 -62C52 -58 64 0 50 48Q4 66 -46 48Z'),
        locks(fur, fu),
        shine(fur, fh, 1.2),
        p('#0a111b', 'M-36 38C-44 0 -36 -42 2 -45C38 -42 46 0 38 36Q0 56 -36 38Z'),
        locks(side, hd),
        shine(side, h, 1.6),
        face(
          {
            skin,
            sh,
            eye: '#1c5d8a',
            eye2: '#7fdcff',
            brow: hd,
            mouth: 'set',
            dark: 1,
            fem: 1,
            lip: '#7a7fa8',
          },
          s,
        ),
        l('#f4fcff', 1.1, 'M17 13L22 18M20 11L25 14M18 19L21 24M-23 14L-20 20', 'opacity=".9"'),
        p(h, CAP.replace('-49', '-44')),
        locks(bang, h),
        at('translate(0 5)', crown(h)),
        p(hi, RING, 0, 'opacity=".7"'),
        shine(bang, hi, 1.1),
      ) +
      at(
        path`translate(${hx} ${hy}) rotate(4)`,
        l(LN, 6.4, 'M0 -58V160') +
          l('#4a5f76', 3.8, 'M0 -58V160') +
          l('#8ba4bc', 1, 'M-1 -58V160') +
          p('#bfe9ff', 'M0 -128L13 -80L5 -52H-5L-13 -80Z', 1.5) +
          p('#5fa6cf', 'M0 -128L13 -80L5 -52H0Z', 0) +
          l('#fff', 1.2, 'M-1 -120L-7 -80L-3 -56') +
          p('#8fd2f5', 'M-9 -74L-27 -92L-12 -60ZM9 -74L25 -88L12 -60Z', 1.3),
      ) +
      grip(d, skin, sh, 'up', 1)
    );
  },
  /* Orin: Totengräber mit breitem Hut, Stoppeln, Schaufel und grüner Flamme */
  grave(s) {
    const d = build(s),
      skin = '#c4ad96',
      sh = '#73594d',
      h = '#24272b',
      hi = '#7d8a81',
      co = '#353d3f',
      cd = '#1a2022',
      pose = { l: 'up', r: 'down' },
      [hx, hy] = hand(d, 'up', -1);
    const bang = [
      [-6, -30, -26, -10, -28, 18, 11],
      [4, -30, -12, -12, -14, 3, 11],
      [18, -30, 24, -8, 20, 10, 11],
      [26, -24, 38, 6, 29, 38, 12],
    ];
    return (
      at(
        'translate(40 30) rotate(34)',
        l(LN, 8, 'M0 -80V160') +
          l('#5e4630', 5, 'M0 -80V160') +
          l('#94724e', 1.1, 'M-1.5 -80V20') +
          p('#6b7472', 'M-17 -84H17L19 -124Q11 -146 0 -152Q-11 -146 -19 -124Z', 1.6) +
          p('#2f3635', 'M2 -84H17L19 -124Q11 -146 0 -152Z', 0) +
          l('#c3cdc9', 1.3, 'M-15 -90L-16 -124Q-9 -142 -1 -148') +
          l(LN, 1.2, 'M0 -84V-112'),
      ) +
      torso(d, skin, sh) +
      l('#8a7566', 1.8, 'M20 92L34 102M-34 146L-24 156') +
      vest(d, co, cd, '#76827d', 23, cd) +
      belt(d, '#14181a', '#93a096', '#101415') +
      arms(d, skin, sh, pose, { cloth: s < 2 ? [co, cd] : 0, torn: s === 1, brace: ['#3a2a1e', '#93a096'] }) +
      grip(d, skin, sh, 'down', 1) +
      l('#9aa79d', 1.6, 'M-18 70Q0 104 20 68') +
      p('#c3cfba', 'M-1.8 88H3V94.5H9V99H3V115H-1.8V99H-7.8V94.5H-1.8Z', 1) +
      head(
        d,
        face(
          { skin, sh, eye: '#1c4a2c', eye2: '#5df08a', brow: h, mouth: 'down', dark: 1, old: 1, man: 1 },
          s,
        ),
        p(
          '#3a332f',
          'M-24 18L-13 37Q-7 41 1 39L16 30Q22 24 24 13Q19 22 8 22Q2 20.5 -3 22.5H-13Q-19 22 -24 18Z',
          0,
          'opacity=".4"',
        ),
        l('#3a332f', 0.9, 'M-14 32l-1 2M-9 35l-.5 2M-3 36v2M4 34l.5 2M10 30l1 2M15 26l1 2'),
        l(LN, 1.5, 'M-13 28.6Q-7 25.4 0 28.4'),
        locks(bang, h),
        shine(bang, hi, 1),
        p('#1c2022', 'M-86 -12Q-44 -32 4 -32Q56 -32 92 -16Q56 -8 38 -16Q4 -26 -32 -14Q-56 -4 -86 -12Z', 1.5),
        p('#2a3133', 'M-34 -24Q-34 -58 -22 -66Q4 -58 28 -68Q42 -58 42 -24Q4 -36 -34 -24Z', 1.5),
        p('#101415', 'M28 -68Q42 -58 42 -24Q30 -29 16 -31Q28 -48 28 -68Z', 0),
        p('#5d6c63', 'M-34 -34Q4 -46 42 -34V-24Q4 -36 -34 -24Z'),
        l('#7d8a85', 1.2, 'M-82 -13Q-42 -30 4 -30Q36 -30 60 -24M-30 -56Q-26 -62 -21 -63'),
        p('#a9bfb1', 'M-30 -32L-22 -36L-19 -28L-27 -25Z', 1),
      ) +
      at(
        path`translate(${hx} ${hy - 32}) scale(${1 + 0.3 * d.m})`,
        c('#5dff8f', 0, 0, 44, 0, 'opacity=".16"') +
          locks(
            [
              [0, 20, -14, -8, 4, -44, 24],
              [6, 20, 20, -4, 18, -28, 14],
              [-6, 20, -22, -2, -18, -26, 13],
            ],
            '#46d977',
            0,
            'opacity=".85"',
          ) +
          locks([[0, 20, -6, -2, 2, -24, 14]], '#e2ffe9', 0),
      ) +
      grip(d, skin, sh, 'up', -1)
    );
  },
};

/* Fertige Figur mit Verwandlung, k = Größe */
export const heroSvg = (id, stage, x, y, k) =>
  `<g transform="translate(${x} ${y}) scale(${k})">${at('translate(0 10) scale(1.3)', power(stage))}${HERO_ART[id](stage)}${at('translate(0 20) scale(1.3)', powerFront(stage))}</g>`;
