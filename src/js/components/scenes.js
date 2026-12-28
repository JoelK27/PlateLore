/* Hintergründe der Welten. Der Himmel nimmt die Farbe des Trainingstags an (--f), davor steht die Heldenfigur.
   stage 0–3 ist die Verwandlungsstufe. */
import { heroSvg } from './heroes.js';

const W = 400,
  H = 220;
const mix = (a, c) => `color-mix(in srgb,var(--f) ${a}%,${c})`;
const path = (fill, d, a = '') => `<path d="${d}" style="fill:${fill}" ${a}/>`;
const circle = (fill, x, y, r, a = '') => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${fill}" ${a}/>`;
const rect = (fill, x, y, w, h, a = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:${fill}" ${a}/>`;
const line = (color, w, d, a = '') =>
  `<path d="${d}" style="stroke:${color}" fill="none" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${a}/>`;
/* gleichbleibende „Zufallszahlen“, damit die Szene beim Neuzeichnen nicht springt */
const noise = (n) => {
  const x = Math.sin(n * 127.1) * 43758.5;
  return x - Math.floor(x);
};
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const group = (t, s) => `<g transform="${t}">${s}</g>`;
const cloud = (x, y, k, c, a = 1) =>
  group(
    `translate(${x} ${y}) scale(${k})`,
    path(c, 'M-46 12Q-56 -4 -36 -8Q-30 -28 -8 -22Q8 -38 24 -20Q48 -22 46 -2Q58 0 54 12Z', `opacity="${a}"`),
  );

let serial = 0; // eindeutige Namen für Verläufe und Ausschnitte
/* Weicher Verlauf von oben nach unten, auch als runder Lichtschein */
const blend = (from, to, x, y, w, h, a = '') => {
  const g = `bl${serial++}`;
  return `<linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:${from}"/><stop offset="1" style="stop-color:${to}"/></linearGradient><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${g})" ${a}/>`;
};
const glow = (color, x, y, r, a) => {
  const g = `bl${serial++}`;
  return `<radialGradient id="${g}"><stop offset="0" style="stop-color:${color}" stop-opacity="${a}"/><stop offset="1" style="stop-color:${color}" stop-opacity="0"/></radialGradient><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${g})"/>`;
};
const BACKDROPS = {
  aura() {
    const x = 200,
      y = 120;
    const ray = (i, n) => {
      const a = (i / n) * Math.PI * 2 + noise(i) * 0.09,
        q = (r, o) => `${(x + Math.cos(a + o) * r).toFixed(1)} ${(y + Math.sin(a + o) * r).toFixed(1)}`;
      return `M${q(70 + noise(i + 9) * 60, 0)}L${q(360, -0.024)}L${q(360, 0.024)}Z`;
    };
    const rock = (a, b, k) =>
      group(
        `translate(${a} ${b}) scale(${k})`,
        path(mix(30, '#140720'), 'M-22 -8L-6 -18L16 -14L24 0L10 8L4 24L-6 12L-20 8Z') +
          path(mix(72, '#ffd0ee'), 'M-22 -8L-6 -18L16 -14L24 0L4 -3Z', 'opacity=".55"'),
      );
    return (
      rect(mix(48, '#150624'), 0, 0, W, H) +
      path(
        mix(82, '#ffa6dc'),
        many(44, (i) => ray(i, 44)),
        'opacity=".55"',
      ) +
      circle(mix(60, '#fff'), x, y, 92, 'opacity=".25"') +
      path(
        mix(38, '#150624'),
        'M0 170L34 132L58 150L92 104L128 158L158 138L200 172L246 134L282 158L318 98L350 146L376 126L400 160V220H0Z',
      ) +
      path(
        mix(62, '#ffb8e4'),
        'M92 104L104 122L94 136L84 122ZM318 98L330 116L320 132L308 116Z',
        'opacity=".6"',
      ) +
      path(
        mix(16, '#150624'),
        'M0 220V186L46 176L84 190L132 180L180 194L228 182L280 192L332 178L400 190V220Z',
      ) +
      line(
        mix(70, '#ffd3f0'),
        1.6,
        'M150 214L170 198L164 190M250 216L238 200L250 190M170 198L190 206',
        'opacity=".8"',
      ) +
      rock(38, 64, 1) +
      rock(82, 26, 0.6) +
      rock(360, 60, 1.05) +
      rock(318, 22, 0.55) +
      rock(20, 118, 0.5) +
      rock(384, 116, 0.55)
    );
  },
  sea() {
    const wave = (y, a, n, o) =>
      `M${-40 + o} ${y}` + many(n, () => `q${120 / n} ${-a} ${240 / n} 0t${240 / n} 0`) + 'V220H-40Z';
    const rope = (x1, x2) =>
      many(8, (i) =>
        line(
          '#4a2a14',
          1.6,
          `M${x1 + ((x2 - x1) * i) / 8} ${24 + i * 20}H${x1 + ((x2 - x1) * i) / 8 + (x2 > x1 ? 44 - i * 4 : -44 + i * 4)}`,
        ),
      );
    return (
      rect(mix(55, '#ffdca0'), 0, 0, W, H) +
      rect(mix(35, '#fff0c9'), 0, 78, W, 60, 'opacity=".55"') +
      circle('#fff6dc', 300, 72, 40) +
      cloud(70, 44, 1, '#fff', 0.85) +
      cloud(356, 34, 0.7, '#fff', 0.8) +
      cloud(236, 26, 0.5, '#fff', 0.6) +
      line('#3a2a3a', 2, 'M120 70q6 -6 11 0q6 -6 11 0M142 88q4 -4 8 0q4 -4 8 0M258 50q5 -5 9 0q5 -5 9 0') +
      path(
        mix(45, '#1d4a5e'),
        'M0 134L20 118L42 126L64 102L88 122L112 134ZM330 134L352 116L378 124L400 110V134Z',
      ) +
      path(mix(30, '#0e6f8c'), 'M0 132H400V220H0Z') +
      path(
        '#fff',
        many(
          16,
          (i) =>
            `M${noise(i) * 380} ${138 + noise(i + 20) * 34}h${10 + noise(i + 40) * 18}v1.800h-${10 + noise(i + 40) * 18}z`,
        ),
        'opacity=".6"',
      ) +
      path(mix(22, '#0a5672'), wave(158, 9, 6, 0)) +
      line('#5b3519', 9, 'M52 220V-10') +
      line('#8a5630', 3, 'M50 220V-10') +
      path('#fff4dc', 'M58 6Q112 18 126 74Q92 66 58 82Z') +
      path('#e6d2a8', 'M58 60Q92 48 124 68L126 74Q92 66 58 82Z') +
      line(mix(100, '#000'), 5, 'M60 34Q92 38 114 50') +
      line('#4a2a14', 2, 'M52 0L-10 190M52 0L150 178') +
      rope(24, -40) +
      path('#7a4a26', 'M0 176H400V220H0Z') +
      path('#5b3519', 'M0 176H400V183H0Z') +
      line(
        '#5b3519',
        2,
        'M0 198H400M70 183V198M190 183V198M300 183V198M30 198V220M130 198V220M250 198V220M350 198V220',
      ) +
      many(9, (i) =>
        path(
          '#8f5a30',
          `M${12 + i * 47} 150h10l3 12l-4 14h-8l-4 -14z`,
          'stroke="#3d2210" stroke-width="1.5"',
        ),
      ) +
      rect('#a56b3b', 0, 142, W, 10, 'rx="3" stroke="#3d2210" stroke-width="1.5"')
    );
  },
  moon() {
    const pagoda = (x, y, k, c) =>
      group(
        `translate(${x} ${y}) scale(${k})`,
        many(3, (i) => {
          const w = 26 + i * 11,
            t = i * 34;
          return (
            path(
              c,
              `M${-w - 14} ${t + 6}Q${-w * 0.6} ${t} ${-w * 0.42} ${t - 14}H${w * 0.42}Q${w * 0.6} ${t} ${w + 14} ${t + 6}L${w} ${t + 10}H${-w}ZM${-w * 0.7} ${t + 10}H${w * 0.7}V${t + 24}H${-w * 0.7}Z`,
            ) +
            rect('#ffc861', -w * 0.4, t + 13, w * 0.24, 9) +
            rect('#ffc861', w * 0.16, t + 13, w * 0.24, 9)
          );
        }) + line(c, 3, 'M0 -14V-34'),
      );
    const bamboo = (x, k) =>
      line(mix(20, '#04110f'), 9, `M${x} 224Q${x + k} 110 ${x + k * 2} -8`) +
      many(6, (i) =>
        line(mix(48, '#0a2a24'), 2, `M${x + k * 2 * (1 - (i * 40) / 220) - 5} ${i * 40 + 6}h10`),
      ) +
      many(8, (i) => {
        const y = 8 + i * 26,
          q = x + k * 2 * (1 - y / 220),
          d = i % 2 ? 1 : -1;
        return path(
          mix(i % 3 ? 26 : 44, '#06201b'),
          `M${q} ${y}q${d * 22} -2 ${d * 38} 15q${d * -24} 3 ${d * -38} -15Z`,
        );
      });
    return (
      rect(mix(38, '#060d1a'), 0, 0, W, H) +
      many(44, (i) =>
        circle('#fff', noise(i) * W, noise(i + 50) * 130, 0.5 + noise(i + 99) * 1.1, 'opacity=".75"'),
      ) +
      circle('#f9f3d8', 200, 92, 88, 'opacity=".14"') +
      circle('#f9f3d8', 200, 92, 74) +
      circle('#e7dfba', 158, 62, 11) +
      circle('#e7dfba', 246, 58, 8) +
      circle('#e7dfba', 252, 112, 14) +
      circle('#e7dfba', 146, 116, 7) +
      cloud(296, 66, 0.8, mix(45, '#101a2c'), 0.9) +
      cloud(98, 96, 0.9, mix(45, '#101a2c'), 0.9) +
      path(mix(44, '#0a1626'), 'M0 168Q44 128 92 152T186 144T290 152T400 134V220H0Z') +
      pagoda(326, 92, 0.86, mix(24, '#070f1a')) +
      pagoda(78, 122, 0.56, mix(30, '#0a1422')) +
      path(mix(14, '#050a12'), 'M0 220V196Q100 170 200 188T400 184V220Z') +
      bamboo(16, 9) +
      bamboo(46, 4) +
      bamboo(384, -9) +
      bamboo(358, -3) +
      many(
        12,
        (i) =>
          circle('#ffe58a', 40 + noise(i + 3) * 320, 130 + noise(i + 33) * 70, 1.8, 'opacity=".9"') +
          circle('#ffe58a', 40 + noise(i + 3) * 320, 130 + noise(i + 33) * 70, 5, 'opacity=".2"'),
      )
    );
  },
  rune() {
    const x = 200,
      y = 96;
    const at = (r, a) => `${(x + Math.sin(a) * r).toFixed(1)} ${(y - Math.cos(a) * r).toFixed(1)}`;
    const ring = (r, w, o) =>
      `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="${w}" opacity="${o}"/>`;
    const signs = [
      'M-4 5L0 -6L4 5M-2 1H2',
      'M-4 -5H4L-4 5H4',
      'M0 -6V6M-4 -2L0 2L4 -2',
      'M-4 5V-5L4 5V-5',
      'M-4 0L0 -6L4 0L0 6Z',
    ];
    const star =
      'M' + Array.from({ length: 7 }, (_, i) => at(80, ((i * 3) / 7) * Math.PI * 2)).join('L') + 'Z';
    const shelf = (a) =>
      many(4, (r) => {
        let q = a + 4;
        return (
          rect('#24153f', a, 8 + r * 50, 84, 46) +
          many(9, (i) => {
            const w = 6 + noise(i + r * 13 + a) * 4,
              h = 26 + noise(i * 3 + r + a) * 14,
              o = rect(
                [mix(70, '#fff'), '#d6a63d', '#5a56c4', '#2f8f86', '#b95480'][
                  Math.floor(noise(i * 7 + r * 3 + a) * 5)
                ],
                q,
                54 + r * 50 - h,
                w,
                h,
                'rx="1"',
              );
            q += w + 1.6;
            return q < a + 84 ? o : '';
          }) +
          rect('#5b3a26', a - 3, 54 + r * 50, 90, 5)
        );
      });
    const candle = (a, b) =>
      circle('#ffd98a', a, b - 14, 15, 'opacity=".25"') +
      rect('#f8efdc', a - 4, b - 4, 8, 22, 'rx="1.5"') +
      path('#ffb52e', `M${a} ${b - 22}Q${a + 7} ${b - 9} ${a} ${b - 6}Q${a - 7} ${b - 9} ${a} ${b - 22}Z`);
    const book = (a, b, t) =>
      group(
        `translate(${a} ${b}) rotate(${t})`,
        path(mix(100, '#000'), 'M-23 -11Q-10 -17 0 -9Q10 -17 23 -11V12Q10 6 0 14Q-10 6 -23 12Z') +
          path('#fffaf0', 'M-20 -12Q-9 -17 0 -9Q9 -17 20 -12V8Q9 3 0 11Q-9 3 -20 8Z') +
          line(
            '#a89bc0',
            1.2,
            'M-16 -8Q-9 -11 -4 -7M-16 -3Q-9 -6 -4 -2M4 -7Q9 -11 16 -8M4 -2Q9 -6 16 -3M0 -9V11',
          ),
      );
    return (
      rect(mix(42, '#160c36'), 0, 0, W, H) +
      shelf(-4) +
      shelf(320) +
      circle(mix(65, '#d9caff'), x, y, 118, 'opacity=".25"') +
      circle(mix(50, '#fff'), x, y, 74, 'opacity=".25"') +
      ring(102, 3, 1) +
      ring(84, 1.6, 0.9) +
      ring(108, 1, 0.7) +
      line('#fff', 1.8, star, 'opacity=".9"') +
      many(18, (i) =>
        group(`rotate(${i * 20} ${x} ${y}) translate(${x} ${y - 93})`, line('#fff', 1.9, signs[i % 5])),
      ) +
      book(104, 52, -16) +
      book(306, 74, 14) +
      candle(88, 150) +
      candle(318, 160) +
      candle(110, 186) +
      many(26, (i) => {
        const a = 90 + noise(i) * 220,
          b = noise(i + 30) * H,
          s = 1.5 + noise(i + 60) * 4;
        return path(
          '#fff',
          `M${a} ${b - s}L${a + s * 0.25} ${b - s * 0.25}L${a + s} ${b}L${a + s * 0.25} ${b + s * 0.25}L${a} ${b + s}L${a - s * 0.25} ${b + s * 0.25}L${a - s} ${b}L${a - s * 0.25} ${b - s * 0.25}Z`,
          'opacity=".85"',
        );
      })
    );
  },
  blade() {
    const pine = (x, y, k) =>
      group(
        `translate(${x} ${y}) scale(${k})`,
        line('#1c1a1f', 7, 'M0 60Q-10 24 6 0Q16 -22 2 -46') +
          line('#1c1a1f', 4, 'M4 4Q26 -6 40 -8M4 -20Q-20 -26 -34 -20') +
          ['2 -52 34 13', '46 -12 30 11', '-38 -24 28 10']
            .map((v) => {
              const [a, b, rx, ry] = v.split(' ');
              return `<ellipse cx="${a}" cy="${b}" rx="${rx}" ry="${ry}" fill="#26332e"/><ellipse cx="${a - 4}" cy="${b - 4}" rx="${rx * 0.7}" ry="${ry * 0.5}" fill="#486053"/>`;
            })
            .join(''),
      );
    return (
      rect('#b5a79c', 0, 0, W, H) +
      circle('var(--f)', 200, 88, 80) +
      path(
        '#7e8186',
        'M0 150L52 96L78 116L118 70L166 134L200 150H0ZM240 150L292 84L326 118L352 98L400 146V150Z',
      ) +
      path('#fff', 'M118 70L134 92L122 96L112 88L104 90ZM292 84L306 100L294 104L282 100Z') +
      path('#a79c93', 'M-10 132Q60 118 120 132T260 130T420 128V152H-10Z', 'opacity=".95"') +
      path('#5c6262', 'M0 176Q90 142 190 164T400 152V220H0Z') +
      path('#a79c93', 'M-10 178Q90 166 170 178T410 172V184Q200 192 -10 188Z', 'opacity=".8"') +
      pine(44, 142, 1.1) +
      pine(360, 134, 0.95) +
      path('#1c1a1f', 'M0 220V196Q110 184 210 198T400 190V220Z') +
      path('#15161a', 'M400 -4V14Q296 50 150 28Q290 34 382 -4Z') +
      path('#fff', 'M400 1V8Q310 34 206 28Q310 24 392 -2Z') +
      many(26, (i) =>
        group(
          `translate(${noise(i + 5) * W} ${noise(i + 25) * 190}) rotate(${noise(i + 45) * 360}) scale(${0.7 + noise(i) * 0.9})`,
          path(i % 3 ? '#f0a3ae' : 'var(--f)', 'M0 0Q5 -7 12 -2Q8 5 0 0Z'),
        ),
      )
    );
  },
  mecha() {
    const dark = '#0c1520',
      steel = '#b9c8d3',
      mid = '#7d93a3',
      low = '#50636f';
    const tower = (i) => {
      const h = 60 + noise(i + 2) * 96,
        a = i * 30 - 10;
      return (
        rect(i % 2 ? '#14233a' : '#101b2d', a, H - h, 31, h) +
        many(Math.floor(h / 13), (j) =>
          many(3, (k) =>
            noise(i * 9 + j * 3 + k) > 0.5
              ? rect(
                  noise(i + j + k) > 0.6 ? 'var(--f)' : '#5fd4e6',
                  a + 5 + k * 8,
                  H - h + 7 + j * 12,
                  4,
                  5,
                  'opacity=".85"',
                )
              : '',
          ),
        )
      );
    };
    const mech =
      path(mid, 'M-128 20L-96 -34L-52 -48L-44 20L-60 120H-116Z', `stroke="${dark}" stroke-width="3"`) +
      path(steel, 'M-122 14L-92 -32L-56 -42L-52 2L-84 34Z', `stroke="${dark}" stroke-width="3"`) +
      path('var(--f)', 'M-108 -4L-90 -26L-66 -32L-66 -24L-86 -18L-100 0Z') +
      line(low, 4, 'M-104 50H-62M-104 62H-62M-104 74H-62') +
      circle(low, -84, 14, 9, `stroke="${dark}" stroke-width="3"`);
    return (
      rect(mix(24, '#0a1226'), 0, 0, W, H) +
      circle('var(--f)', 200, 92, 86, 'opacity=".9"') +
      many(8, (i) => rect(mix(24, '#0a1226'), 100, 96 + i * 11, 200, 2 + i * 0.9)) +
      many(14, tower) +
      line('#5fd4e6', 2, 'M0 48H70M330 34H400M0 54H48M352 40H400', 'opacity=".7"') +
      group(
        'translate(200 124) scale(.88)',
        mech +
          `<g transform="scale(-1 1)">${mech}</g>` +
          path(low, 'M-56 -20H56L48 120H-48Z', `stroke="${dark}" stroke-width="3"`) +
          path(steel, 'M-34 -92L-22 -104H22L34 -92L28 -50H-28Z', `stroke="${dark}" stroke-width="3"`) +
          path('var(--f)', 'M-4 -104L0 -124L4 -104Z', `stroke="${dark}" stroke-width="2"`) +
          path(dark, 'M-26 -90H26L22 -70H-22Z') +
          path('#fff', 'M-20 -85H-5L-8 -76H-17ZM20 -85H5L8 -76H17Z') +
          path(
            steel,
            'M-34 -92L-62 -112L-30 -78ZM34 -92L62 -112L30 -78Z',
            `stroke="${dark}" stroke-width="3"`,
          ),
      ) +
      many(10, (i) => line('#fff', 1.4, `M${noise(i) * 400} ${noise(i + 9) * 170}l-7 20`, 'opacity=".35"'))
    );
  },
  lantern() {
    const house = (x, w, h, c, s) =>
      rect(c, x, H - h, w, h) +
      path(
        '#141a2b',
        `M${x - 12} ${H - h + 5}Q${x + w / 2} ${H - h - 26} ${x + w + 12} ${H - h + 5}L${x + w + 6} ${H - h + 12}H${x - 6}Z`,
      ) +
      many(Math.floor(h / 44), (j) =>
        many(
          2,
          (k) =>
            rect(
              noise(s + j * 2 + k) > 0.35 ? '#ffce72' : '#26314a',
              x + 9 + (k * (w - 14)) / 2,
              H - h + 24 + j * 42,
              (w - 28) / 2,
              24,
              'rx="1.5"',
            ) +
            line('#141a2b', 1.6, `M${x + 9 + (k * (w - 14)) / 2 + (w - 28) / 4} ${H - h + 24 + j * 42}v24`),
        ),
      );
    const lamp = (x, y, k) =>
      group(
        `translate(${x} ${y}) scale(${k})`,
        circle('#ffb84d', 0, 0, 30, 'opacity=".22"') +
          line('#0e1420', 2, 'M0 -34V-14') +
          path('var(--f)', 'M-13 -13Q-21 0 -13 14H13Q21 0 13 -13Z') +
          path('#ffd98a', 'M-5 -13Q-9 0 -5 14H5Q9 0 5 -13Z') +
          rect('#0e1420', -9, -17, 18, 5, 'rx="1"') +
          rect('#0e1420', -9, 13, 18, 5, 'rx="1"'),
      );
    return (
      rect(mix(26, '#0c1528'), 0, 0, W, H) +
      circle('#ffe9b8', 200, 52, 30, 'opacity=".95"') +
      circle('#ffe9b8', 200, 52, 46, 'opacity=".12"') +
      cloud(150, 40, 0.8, mix(28, '#18243d'), 0.95) +
      cloud(256, 66, 0.7, mix(28, '#18243d'), 0.95) +
      house(112, 60, 104, '#1f2b45', 3) +
      house(232, 58, 112, '#1f2b45', 8) +
      house(-14, 74, 172, '#28344f', 1) +
      house(58, 60, 140, '#222e49', 5) +
      house(290, 58, 146, '#222e49', 6) +
      house(344, 74, 180, '#28344f', 2) +
      path('#1a2338', 'M150 220L186 150H214L250 220Z') +
      path('#ffce72', 'M176 220L194 156H206L224 220Z', 'opacity=".25"') +
      line('#0e1420', 2, 'M50 56Q120 96 200 88T350 48') +
      lamp(92, 112, 0.9) +
      lamp(146, 122, 0.7) +
      lamp(262, 118, 0.7) +
      lamp(318, 104, 0.95) +
      many(40, (i) =>
        line('#bcd3f5', 1.2, `M${noise(i) * 420} ${noise(i + 60) * 200}l-4 15`, 'opacity=".45"'),
      ) +
      many(
        6,
        (i) =>
          `<ellipse cx="${30 + i * 68}" cy="${206 + (i % 2) * 7}" rx="24" ry="3.5" fill="#ffce72" opacity=".28"/>`,
      )
    );
  },
  arena() {
    const beam = (x, a) => path('#fff', `M${x} -6L${x + a - 38} 220H${x + a + 38}Z`, 'opacity=".13"');
    return (
      rect(mix(46, '#1c0a14'), 0, 0, W, H) +
      path(mix(32, '#1c0a14'), 'M-10 40Q200 96 410 40V150H-10Z') +
      path(mix(22, '#1c0a14'), 'M-10 84Q200 138 410 84V170H-10Z') +
      many(170, (i) => {
        const row = Math.floor(i / 34),
          x = (i % 34) * 12.2 + (row % 2) * 6 + noise(i) * 4 - 4,
          y = 62 + row * 17 + noise(i + 7) * 4 + 34 * (1 - ((x - 200) / 200) ** 2);
        return (
          circle(
            ['#e8b48a', '#f4d3b0', '#8f5a3c', mix(80, '#fff'), '#c9d3e6'][Math.floor(noise(i + 11) * 5)],
            x,
            y,
            4.4,
          ) +
          rect(
            ['#3f4f7a', mix(90, '#000'), '#d9a53a', '#4a7a5c', '#7a4a7a'][Math.floor(noise(i + 90) * 5)],
            x - 5,
            y + 4,
            10,
            8,
            'rx="3"',
          )
        );
      }) +
      line('#f2bd3a', 3, 'M-10 38Q200 94 410 38') +
      many(9, (i) => {
        const x = 20 + i * 45,
          y = 40 + 27 * (1 - ((x - 200) / 210) ** 2);
        return path(
          i % 2 ? 'var(--f)' : '#f7ead2',
          `M${x - 11} ${y}H${x + 11}L${x} ${y + 24}Z`,
          'stroke="#1c0a14" stroke-width="1.5"',
        );
      }) +
      beam(40, 130) +
      beam(130, 40) +
      beam(270, -40) +
      beam(360, -130) +
      many(4, (i) => rect('#fff8e0', 28 + i * 107, -2, 24, 9, 'rx="3"')) +
      path('#d8b98c', 'M0 220V178Q200 160 400 178V220Z') +
      path('#b8925f', 'M0 178Q200 160 400 178V185Q200 168 0 185Z') +
      many(2, (i) => line('#fff', 4, `M0 ${150 + i * 18}Q200 ${132 + i * 18} 400 ${150 + i * 18}`)) +
      rect('#5b2a1c', 8, 118, 12, 74, 'rx="3"') +
      rect('#5b2a1c', 380, 118, 12, 74, 'rx="3"') +
      many(34, (i) =>
        group(
          `translate(${noise(i + 3) * 400} ${noise(i + 70) * 170}) rotate(${noise(i) * 180})`,
          rect(['#f2bd3a', '#fff', '#5fd4e6', mix(70, '#fff')][i % 4], -3, -1.5, 6.5, 3),
        ),
      )
    );
  },
  crow() {
    const tree = (x, y, k) =>
      group(
        `translate(${x} ${y}) scale(${k} ${Math.abs(k)})`,
        line('#070409', 9, 'M0 130Q-6 70 4 30') +
          line('#070409', 5, 'M2 60Q-16 30 -34 20M4 30Q0 0 14 -30M3 44Q26 26 40 4') +
          line(
            '#070409',
            2.4,
            'M-34 20L-52 22M-24 24L-34 4L-46 -4M14 -30L8 -50M12 -20L30 -38L30 -52M40 4L58 0M32 14L46 22M6 6L-10 -14L-10 -28M-34 4L-30 -10',
          ),
      );
    const bird = (x, y, k) =>
      path(
        '#070409',
        `M${x} ${y}q${-9 * k} ${-9 * k} ${-20 * k} ${-5 * k}q${10 * k} ${1 * k} ${15 * k} ${9 * k}q${3 * k} ${5 * k} ${6 * k} ${4 * k}q${3 * k} ${-1 * k} ${5 * k} ${-5 * k}q${4 * k} ${-8 * k} ${15 * k} ${-11 * k}q${-13 * k} ${-1 * k} ${-21 * k} ${8 * k}z`,
      );
    return (
      rect(mix(24, '#08040a'), 0, 0, W, H) +
      circle(mix(80, '#ff5a4a'), 200, 88, 96, 'opacity=".22"') +
      circle(mix(82, '#ff6a50'), 200, 88, 78) +
      many(9, (i) =>
        circle(
          mix(66, '#1a0508'),
          145 + noise(i) * 110,
          34 + noise(i + 9) * 104,
          4 + noise(i + 19) * 10,
          'opacity=".5"',
        ),
      ) +
      cloud(92, 74, 1.5, '#120a12', 0.85) +
      cloud(318, 104, 1.6, '#120a12', 0.85) +
      cloud(246, 38, 0.9, '#120a12', 0.7) +
      path(
        mix(16, '#0a0509'),
        'M0 172L30 150L38 116L46 150L64 158V128L70 108L76 128V160L120 172L280 170L318 154V120L325 98L332 120V150L352 146L360 104L368 146L400 164V220H0Z',
      ) +
      rect(mix(80, '#ff5a4a'), 68, 134, 4, 10) +
      rect(mix(80, '#ff5a4a'), 323, 126, 4, 11) +
      rect(mix(80, '#ff5a4a'), 358, 120, 3, 9) +
      path('#070409', 'M0 220V194Q100 180 200 190T400 186V220Z') +
      tree(24, 78, 1.05) +
      tree(380, 66, -1.1) +
      bird(118, 44, 1) +
      bird(290, 30, 1.2) +
      bird(330, 62, 0.7) +
      bird(78, 26, 0.6) +
      bird(150, 20, 0.5) +
      many(14, (i) =>
        group(
          `translate(${noise(i + 4) * W} ${noise(i + 44) * H}) rotate(${noise(i) * 360})`,
          path('#120a14', 'M0 0Q6 -4 16 0Q6 4 0 0Z'),
        ),
      )
    );
  },
  ash() {
    const pillar = (x, w) =>
      rect('#1a1312', x, -4, w, 230) +
      rect('#2b201d', x, -4, w * 0.32, 230) +
      rect('#0c0808', x + w * 0.74, -4, w * 0.26, 230) +
      rect('#2b201d', x - 6, 26, w + 12, 9) +
      rect('#0c0808', x - 6, 35, w + 12, 3) +
      line('#0c0808', 1.2, `M${x + w * 0.5} 60l-5 22l7 14l-4 20`);
    const banner = (x) =>
      path('var(--f)', `M${x - 15} 30H${x + 15}V122L${x + 8} 112L${x + 2} 130L${x - 5} 114L${x - 15} 124Z`) +
      path('#000', `M${x + 3} 30H${x + 15}V122L${x + 8} 112L${x + 3} 126Z`, 'opacity=".4"') +
      line('#e9c9a0', 1.6, `M${x - 8} 66H${x + 8}M${x - 6} 60V72M${x + 6} 60V72`, 'opacity=".7"');
    return (
      rect(mix(16, '#0a0605'), 0, 0, W, H) +
      path(mix(46, '#1a0a06'), 'M118 220V84Q118 -6 200 -22Q282 -6 282 84V220Z') +
      path(mix(80, '#ff9a4a'), 'M134 220V88Q134 14 200 0Q266 14 266 88V220Z', 'opacity=".55"') +
      many(12, (i) =>
        line(
          '#140b09',
          3.4,
          `M200 72L${(200 + Math.cos((i / 12) * 6.283) * 70).toFixed(1)} ${(72 + Math.sin((i / 12) * 6.283) * 70).toFixed(1)}`,
        ),
      ) +
      `<g fill="none" stroke="#140b09" stroke-width="4"><circle cx="200" cy="72" r="66"/><circle cx="200" cy="72" r="38"/><circle cx="200" cy="72" r="16"/></g>` +
      path('#0f0908', 'M120 220V120L134 96L146 120V150H254V120L266 96L280 120V220Z') +
      path('#1f1613', 'M126 220V124L134 108L141 124V156H259V124L266 108L274 124V220Z') +
      pillar(24, 34) +
      pillar(342, 34) +
      pillar(-18, 26) +
      pillar(392, 26) +
      banner(86) +
      banner(314) +
      path('#0a0605', 'M0 220V200H400V220Z') +
      many(46, (i) =>
        circle(
          ['#ff7a2a', '#ffb04a', '#ff4d12'][i % 3],
          noise(i) * W,
          noise(i + 50) * H,
          0.7 + noise(i + 80) * 1.7,
          'opacity=".9"',
        ),
      ) +
      many(5, (i) => cloud(noise(i + 6) * W, 196 + noise(i) * 16, 1.4, '#2a1c18', 0.5))
    );
  },
  frost() {
    const spike = (x, y, w, h) =>
      path('#5d8fb2', `M${x - w} ${y}L${x} ${y - h}L${x + w} ${y}Z`) +
      path('#27475f', `M${x} ${y - h}L${x + w} ${y}H${x + w * 0.1}Z`) +
      line('#d8f2ff', 1, `M${x - w * 0.7} ${y - h * 0.2}L${x} ${y - h}`);
    return (
      rect(mix(18, '#050b14'), 0, 0, W, H) +
      many(34, (i) =>
        circle('#dcecff', noise(i) * W, noise(i + 40) * 90, 0.5 + noise(i + 70), 'opacity=".7"'),
      ) +
      path(
        mix(70, '#7affd8'),
        'M-10 70Q60 10 130 48T270 34T410 60V92Q330 58 268 74T132 84T-10 112Z',
        'opacity=".22"',
      ) +
      path(mix(80, '#a0c8ff'), 'M-10 44Q80 -8 170 26T410 16V40Q300 22 220 50T-10 74Z', 'opacity=".22"') +
      path(
        '#14263a',
        'M0 160L44 92L70 120L112 62L160 138L200 116L246 142L296 70L334 118L366 86L400 130V220H0Z',
      ) +
      path(
        '#4f718f',
        'M112 62L126 86L114 98L104 88L94 96ZM296 70L310 90L298 104L284 90ZM44 92L54 106L44 116L34 108Z',
      ) +
      path('#0b1522', 'M88 220V64H112V86H124V60H148V220ZM256 220V52H280V78H292V58H314V220Z') +
      path('#0b1522', 'M124 104Q200 40 280 104V84Q200 18 124 84Z') +
      line('#86b6d6', 2, 'M88 64H112M124 60H148M256 52H280M292 58H314M130 82Q200 24 274 82') +
      many(9, (i) =>
        path(
          '#a9d8f2',
          `M${128 + i * 17} ${88 - Math.sin(((i + 0.5) / 9) * 3.14) * 34}l4 ${12 + noise(i) * 14}l4 ${-12 - noise(i) * 14}z`,
          'opacity=".8"',
        ),
      ) +
      path('#1b2f45', 'M0 220V178Q90 160 190 176T400 168V220Z') +
      spike(28, 208, 15, 84) +
      spike(56, 214, 11, 52) +
      spike(6, 214, 12, 58) +
      spike(372, 208, 16, 92) +
      spike(344, 214, 11, 54) +
      spike(396, 214, 12, 66) +
      path('#a9c6dc', 'M0 220V204Q100 192 200 202T400 198V220Z', 'opacity=".7"') +
      many(70, (i) =>
        circle('#fff', noise(i + 9) * W, noise(i + 66) * H, 0.6 + noise(i + 33) * 1.6, 'opacity=".75"'),
      ) +
      many(9, (i) =>
        line('#dff4ff', 1, `M${noise(i) * W} ${noise(i + 5) * H}h${30 + noise(i) * 40}`, 'opacity=".25"'),
      )
    );
  },
  grave() {
    const stone = (x, y, k, t, a) =>
      group(
        `translate(${x} ${y}) rotate(${a}) scale(${k})`,
        t
          ? path('#39443f', 'M-16 40V-10Q-16 -28 0 -28Q16 -28 16 -10V40Z') +
              path('#1a211e', 'M4 -28Q16 -26 16 -10V40H6Z') +
              line('#121815', 1.6, 'M-8 -8H8M-8 0H8M-6 8H6M-14 22L-6 16L-8 28') +
              line('#6a7a72', 1.2, 'M-14 20V-10Q-14 -26 0 -26')
          : path('#39443f', 'M-6 44V-6H-20V-17H-6V-34H6V-17H20V-6H6V44Z') +
              path('#1a211e', 'M1 -34H6V-17H20V-6H6V44H1Z') +
              line('#6a7a72', 1.2, 'M-5 42V-7H-19V-16'),
      );
    const wisp = (x, y, k) =>
      group(
        `translate(${x} ${y}) scale(${k})`,
        circle('#5dff8f', 0, 0, 24, 'opacity=".14"') +
          path('#7dffa6', 'M0 -26Q12 -8 8 4Q4 12 0 12Q-8 12 -9 2Q-8 -6 0 -26Z', 'opacity=".85"') +
          path('#eafff0', 'M0 -12Q6 -2 4 5Q0 10 -4 5Q-5 -2 0 -12Z'),
      );
    return (
      rect(mix(34, '#07110d'), 0, 0, W, H) +
      circle('#cfe0c8', 292, 50, 60, 'opacity=".1"') +
      circle('#d3e0c6', 292, 50, 32) +
      circle('#a9b99f', 282, 42, 5) +
      circle('#a9b99f', 302, 60, 7) +
      cloud(330, 62, 1, '#0d1512', 0.9) +
      cloud(250, 34, 0.7, '#0d1512', 0.8) +
      path('#0c1411', 'M118 170V104L160 72L176 84V40L188 14L200 40V84L216 74L256 104V170Z') +
      path(
        mix(60, '#c8ff9a'),
        'M180 112Q188 96 196 112V136H180ZM136 116H148V136H136ZM226 116H238V136H226Z',
        'opacity=".8"',
      ) +
      line('#0c1411', 2.4, 'M188 14V0M183 5H193') +
      path('#101915', 'M0 162Q100 138 200 158T400 146V220H0Z') +
      line('#050807', 11, 'M44 220Q34 150 50 96') +
      line('#050807', 6, 'M48 130Q24 100 6 96M50 100Q52 60 78 34M49 116Q80 96 104 98') +
      line(
        '#050807',
        2.6,
        'M6 96L-10 84M22 100L14 74M78 34L76 8M68 48L96 30M104 98L122 84M88 98L104 116M50 84L34 52L36 30',
      ) +
      many(21, (i) => line('#050807', 2.6, `M${240 + i * 9} 188V${142 - (i % 2) * 5}`)) +
      many(21, (i) =>
        path(
          '#050807',
          `M${237 + i * 9} ${142 - (i % 2) * 5}L${240 + i * 9} ${132 - (i % 2) * 5}L${243 + i * 9} ${142 - (i % 2) * 5}Z`,
        ),
      ) +
      line('#050807', 3, 'M236 152H420M236 178H420') +
      stone(92, 164, 1, 1, -7) +
      stone(330, 172, 1.05, 0, 6) +
      stone(24, 184, 0.9, 0, -10) +
      stone(376, 184, 0.95, 1, 5) +
      stone(276, 162, 0.7, 1, -4) +
      many(
        6,
        (i) =>
          `<ellipse cx="${noise(i) * W}" cy="${168 + noise(i + 5) * 44}" rx="${90 + noise(i) * 60}" ry="${8 + noise(i + 3) * 8}" fill="#a9c9b4" opacity=".13"/>`,
      ) +
      path('#070b09', 'M0 220V206Q100 196 200 204T400 200V220Z') +
      wisp(122, 106, 0.8) +
      wisp(318, 112, 0.7) +
      wisp(356, 82, 0.45) +
      wisp(66, 70, 0.4)
    );
  },
  /* ---------- Welten ohne Figur: Die Landschaft selbst wächst mit jeder Stufe ---------- */
  volcano(s) {
    const lava = 'M200 74',
      hot = (d, w) =>
        line('#ff4a12', w + 5, d, 'opacity=".35"') + line('#ff7a1f', w, d) + line('#ffe08a', w * 0.4, d);
    const smoke = (n, spread) =>
      many(n, (i) => {
        const t = i / n;
        return circle(
          i % 2 ? mix(26, '#1a0f12') : mix(40, '#2a1716'),
          200 + (noise(i) - 0.5) * (16 + t * spread) + t * 26,
          66 - t * 78,
          9 + t * 26 + noise(i + 7) * 8,
          'opacity=".85"',
        );
      });
    return (
      blend(mix(18, '#120709'), mix(62, '#8a2a10'), 0, 0, W, 170) +
      glow('#ffa04a', 200, 84, 150, 0.35 + s * 0.17) +
      many(40, (i) =>
        circle('#ffd9b0', noise(i) * W, noise(i + 50) * 90, 0.5 + noise(i + 9) * 0.7, 'opacity=".5"'),
      ) +
      path(
        mix(28, '#1c0d10'),
        'M0 150L38 118L62 132L98 98L136 140L180 128L262 134L300 104L334 130L366 108L400 138V220H0Z',
      ) +
      smoke(8 + s * 7, 60 + s * 50) +
      (s > 1
        ? many(s > 2 ? 26 : 13, (i) => {
            const a = -Math.PI / 2 + (noise(i + 3) - 0.5) * 1.7,
              r = 40 + noise(i + 20) * (s > 2 ? 86 : 50),
              x = 200 + Math.cos(a) * r,
              y = 76 + Math.sin(a) * r;
            return (
              line('#ff7a1f', 2.4, `M200 74Q${200 + (x - 200) * 0.45} ${y - 14} ${x} ${y}`, 'opacity=".8"') +
              circle('#ffd27a', x, y, 1.4 + noise(i) * 2)
            );
          }) +
          path('#ff8a2a', 'M186 76Q192 40 200 26Q208 40 214 76Z') +
          path('#ffe9a8', 'M193 76Q197 54 200 44Q204 56 207 76Z')
        : '') +
      (s > 2
        ? line('#fff', 1.8, 'M128 4L142 26L134 28L150 54M276 0L262 24L272 27L254 50') +
          line('var(--f)', 5, 'M128 4L142 26L134 28L150 54M276 0L262 24L272 27L254 50', 'opacity=".45"')
        : '') +
      path(
        mix(16, '#1a0d10'),
        'M70 196C112 176 150 122 180 74Q190 80 200 76Q211 81 220 74C250 122 290 176 332 196Z',
      ) +
      path(
        '#0b0507',
        'M200 76Q211 81 220 74C250 122 290 176 332 196H236C240 150 216 116 200 76Z',
        'opacity=".6"',
      ) +
      many(7, (i) =>
        line(
          mix(40, '#4a2018'),
          1.4,
          `M${184 - i * 13} ${92 + i * 14}q-${3 + i} ${8 + i} -${8 + i * 2} ${14 + i}`,
          'opacity=".7"',
        ),
      ) +
      path(
        '#ff9a3c',
        'M181 75Q190 81 200 77Q211 82 219 75Q210 71 200 72Q190 71 181 75Z',
        `opacity="${0.45 + s * 0.18}"`,
      ) +
      (s > 0
        ? hot(`${lava}Q194 100 202 118T190 156Q180 176 188 196`, 3 + s) +
          hot('M208 78Q222 104 226 124T252 168Q262 182 264 196', 2 + s * 0.7)
        : hot('M198 78Q196 92 201 102', 2)) +
      (s > 1 ? hot('M190 78Q176 106 168 126T138 172L128 194', 2.6) : '') +
      (s > 2 ? hot('M202 120Q214 140 210 158T224 194M226 126Q240 132 254 148', 2.4) : '') +
      (s > 0
        ? path('#c23a0c', `M${96 - s * 14} 200Q200 ${188 - s * 2} ${304 + s * 14} 200V220H60Z`) +
          path(
            '#ff8a2a',
            `M${120 - s * 14} 200Q200 ${191 - s * 2} ${282 + s * 14} 200Q200 212 ${120 - s * 14} 200Z`,
          ) +
          path('#ffe08a', 'M156 199Q200 193 246 199Q200 205 156 199Z', 'opacity=".9"') +
          glow('#ff7a1f', 200, 198, 110, 0.35)
        : '') +
      path(
        mix(12, '#120809'),
        'M0 220V184L30 176L58 190L104 184L130 206L206 209L272 206L310 186L352 192L400 178V220Z',
      ) +
      path(
        '#080405',
        'M0 220V160L10 190L18 150L28 196L40 172L46 204L60 220ZM400 220V152L390 186L380 146L372 194L358 168L352 206L338 220Z',
      ) +
      many(14 + s * 12, (i) =>
        circle(
          i % 3 ? '#ff9a3c' : '#ffe08a',
          noise(i + 70) * W,
          30 + noise(i + 90) * 170,
          0.7 + noise(i + 5) * 1.3,
          'opacity=".85"',
        ),
      )
    );
  },
  cosmos(s) {
    const star = (x, y, r) =>
      path(
        '#fff',
        `M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`,
      );
    const ring = (front) => {
      const arc = (r) =>
        front ? `M${-r} 0A${r} ${r * 0.24} 0 0 0 ${r} 0` : `M${-r} 0A${r} ${r * 0.24} 0 0 1 ${r} 0`;
      return group(
        'translate(200 108) rotate(-16)',
        line(mix(55, '#ffd9f5'), 7, arc(92)) +
          line(mix(75, '#2a1440'), 3, arc(102)) +
          line('#fff2ff', 1.6, arc(84)) +
          line(mix(45, '#fff'), 1.4, arc(110)),
      );
    };
    const spiral = (r0, turn) =>
      many(230, (i) => {
        const t = i / 230,
          a = turn + t * 5.4 + (noise(i + 17) - 0.5) * 0.75,
          r = 46 + t * r0 + (noise(i + 71) - 0.5) * 16;
        return circle(
          i % 4 ? mix(45, '#fff') : '#fff',
          200 + Math.cos(a) * r * 1.45,
          106 + Math.sin(a) * r * 0.66,
          0.5 + noise(i) ** 2 * 1.7,
          `opacity="${0.85 - t * 0.5}"`,
        );
      });
    const comet = (x, y, k) =>
      group(
        `translate(${x} ${y}) rotate(-28) scale(${k})`,
        path(mix(40, '#fff'), 'M0 -3Q50 -5 96 0Q50 5 0 3Z', 'opacity=".35"') +
          path('#fff', 'M0 -1.6Q30 -2 58 0Q30 2 0 1.6Z', 'opacity=".8"') +
          circle('#fff', 0, 0, 3.6),
      );
    return (
      rect(mix(20, '#080414'), 0, 0, W, H) +
      many(9, (i) =>
        glow(
          mix(i % 2 ? 80 : 45, i % 3 ? '#3a55d8' : '#e070d0'),
          20 + i * 46,
          160 - i * 15 + (noise(i) - 0.5) * 50,
          62 + noise(i + 3) * 46,
          0.32 + s * 0.09,
        ),
      ) +
      many(120, (i) =>
        circle(
          i % 7 ? '#fff' : '#ffd9a8',
          noise(i) * W,
          noise(i + 200) * H,
          0.4 + noise(i + 30) ** 3 * 1.5,
          `opacity="${0.35 + noise(i + 60) * 0.6}"`,
        ),
      ) +
      (s > 1 ? glow('#ffd9f5', 200, 106, 150, 0.4) + spiral(120, 0) + spiral(120, Math.PI) : '') +
      (s > 2
        ? glow('#fff', 200, 106, 104, 0.95) +
          many(8, (i) =>
            group(
              `rotate(${i * 45 + 12} 200 106)`,
              path('#fff', i % 2 ? 'M196 106L200 14L204 106Z' : 'M194 106L200 -34L206 106Z', 'opacity=".5"'),
            ),
          )
        : '') +
      glow(mix(60, '#fff'), 200, 106, 80, 0.55) +
      (s > 0 ? ring(false) : '') +
      `<clipPath id="pl${serial}"><circle cx="200" cy="106" r="52"/></clipPath><g clip-path="url(#pl${serial++})">` +
      circle(mix(74, '#ffb0e8'), 200, 106, 52) +
      path(mix(50, '#ffe0f6'), 'M140 78Q180 92 260 70V82Q190 104 140 92Z', 'opacity=".75"') +
      path(mix(80, '#38105a'), 'M140 108Q196 124 260 98V112Q200 138 140 122Z', 'opacity=".7"') +
      path(mix(55, '#ffd0f0'), 'M140 138Q200 148 260 128V134Q200 156 140 146Z', 'opacity=".6"') +
      path(mix(85, '#1c0838'), 'M176 92q12 -6 22 0q-10 7 -22 0Z', 'opacity=".6"') +
      path('#080414', 'M226 50C254 74 262 130 214 162H270V40Z', 'opacity=".55"') +
      path('#080414', 'M240 54C272 84 262 140 206 166H280V40Z', 'opacity=".4"') +
      line('#fff', 2.4, 'M162 74Q176 58 196 56', 'opacity=".6"') +
      '</g>' +
      (s > 0 ? ring(true) : '') +
      circle(mix(30, '#b9b0d0'), 296, 52, 13) +
      path('#080414', 'M299 39A13 13 0 0 1 299 65Q308 52 299 39Z', 'opacity=".6"') +
      circle(mix(40, '#6a6088'), 292, 48, 2.6) +
      circle(mix(40, '#6a6088'), 295, 57, 1.8) +
      (s > 0 ? comet(64, 66, 0.8) : '') +
      (s > 1 ? comet(300, 150, 0.6) + comet(108, 26, 0.45) : '') +
      circle(mix(60, '#4aa8d8'), 96, 158, 8 + s) +
      path(
        '#080414',
        `M98 ${150 - s}a${8 + s} ${8 + s} 0 0 1 0 ${16 + 2 * s}q7 -8 0 -${16 + 2 * s}Z`,
        'opacity=".55"',
      ) +
      many(8 + s * 5, (i) => {
        const x = 20 + noise(i + 11) * 360,
          y = 14 + noise(i + 41) * 180;
        return Math.hypot((x - 200) * 0.6, y - 106) < 62 ? '' : star(x, y, 3 + noise(i) * 5);
      })
    );
  },
  abyss(s) {
    const jelly = (x, y, k, a) =>
      group(
        `translate(${x} ${y}) scale(${k})`,
        circle(mix(40, '#8ff5ff'), 0, 0, 34, `opacity="${0.12 * a}"`) +
          many(5, (i) =>
            line(
              mix(35, '#c8fbff'),
              1.6,
              `M${-12 + i * 6} 6q${i % 2 ? 6 : -6} 12 0 24t${i % 2 ? -5 : 5} ${18 + noise(i) * 12}`,
              `opacity="${0.7 * a}"`,
            ),
          ) +
          path(
            mix(45, '#7feaff'),
            'M-19 7C-20 -14 -9 -22 0 -22C9 -22 20 -14 19 7Q14 2 9.5 7Q5 2 0 7Q-5 2 -9.5 7Q-14 2 -19 7Z',
            `opacity="${0.85 * a}"`,
          ) +
          path('#fff', 'M-13 -2C-13 -12 -7 -17 -1 -18C-7 -13 -9 -8 -9 0Z', `opacity="${0.6 * a}"`) +
          circle('#fff', 3, -7, 2.4, `opacity="${0.7 * a}"`),
      );
    const column = (x, h, w, broken) =>
      rect(mix(34, '#2a6878'), x - w / 2, 200 - h, w, h) +
      rect('#03090f', x + w * 0.1, 200 - h, w * 0.4, h, 'opacity=".5"') +
      many(3, (i) =>
        rect(mix(46, '#79bcc6'), x - w / 2 + 2 + i * w * 0.2, 200 - h + 4, 1.2, h - 8, 'opacity=".6"'),
      ) +
      (broken
        ? path(
            mix(34, '#2a6878'),
            `M${x - w / 2} ${200 - h}l${w * 0.3} -9l${w * 0.2} 6l${w * 0.3} -10l${w * 0.2} 13Z`,
          )
        : rect(mix(40, '#3f8493'), x - w / 2 - 4, 193 - h, w + 8, 8));
    const whale = (x, y, k) =>
      group(
        `translate(${x} ${y}) scale(${k})`,
        path(
          mix(34, '#1d5a70'),
          'M-120 4C-112 -26 -64 -38 -10 -32C36 -28 74 -12 104 -6Q122 -26 142 -28Q136 -12 124 0Q138 10 142 24Q120 20 104 6C70 18 30 30 -14 32C-70 34 -116 24 -120 4Z',
        ) +
          path(mix(48, '#8ed3dc'), 'M-118 10C-84 18 -40 18 0 10C-24 32 -92 38 -118 10Z', 'opacity=".55"') +
          many(6, (i) =>
            line(
              '#04121b',
              1.2,
              `M${-112 + i * 5} ${13 + i * 1.4}Q${-70 + i * 5} ${24 + i} ${-24 + i * 4} ${16 + i * 0.6}`,
              'opacity=".5"',
            ),
          ) +
          path(mix(26, '#12404f'), 'M-44 16C-36 40 -14 56 6 58C0 40 -8 26 -20 14Z') +
          circle('#dffbff', -92, -2, 2.4) +
          line('#04121b', 1.4, 'M-120 6Q-100 10 -84 4') +
          (s > 2
            ? many(34, (i) =>
                circle(
                  i % 3 ? '#9ff6ff' : '#fff',
                  -96 + noise(i) * 180,
                  -20 + noise(i + 44) * 30 * (1 - i / 60),
                  0.8 + noise(i + 8) * 1.6,
                ),
              ) + line('#9ff6ff', 1.4, 'M-100 -10Q-40 -30 30 -20T104 -2', 'opacity=".8"')
            : ''),
      );
    return (
      blend(mix(72, '#5fc4cf'), mix(22, '#030d18'), 0, 0, W, H) +
      glow('#dffcff', 200, -14, 190, 0.75) +
      many(6, (i) =>
        path(
          mix(40, '#c8fbff'),
          `M${150 + i * 18} -4L${40 + i * 62} 220H${78 + i * 62}L${164 + i * 18} -4Z`,
          `opacity="${0.07 + s * 0.02}"`,
        ),
      ) +
      path(
        mix(24, '#06202c'),
        'M0 220V120Q30 92 60 128Q88 146 104 178L130 220ZM400 220V104Q374 84 346 118Q318 142 300 176L276 220Z',
      ) +
      (s > 1 ? whale(s > 2 ? 194 : 214, s > 2 ? 62 : 70, s > 2 ? 0.98 : 0.6) : '') +
      column(112, 92, 20, 1) +
      column(150, 66, 17, 0) +
      column(250, 70, 17, 0) +
      column(290, 104, 20, 0) +
      path(mix(40, '#3f8493'), 'M134 126L200 98L266 126V135H134Z') +
      path(mix(30, '#22586a'), 'M150 124L200 104L250 124Z') +
      path('#03090f', 'M200 98L266 126V135H200Z', 'opacity=".4"') +
      path(mix(60, '#a8f4ff'), 'M200 109L209 118L200 128L191 118Z', `opacity="${0.35 + s * 0.2}"`) +
      (s > 0 ? circle('#a8f4ff', 200, 118, 16, `opacity="${0.12 * s}"`) : '') +
      path(mix(14, '#041019'), 'M0 220V192Q50 180 104 194T210 190T318 194T400 184V220Z') +
      many(11, (i) => {
        const x = 12 + i * 38 + noise(i) * 14,
          h = 26 + noise(i + 6) * 40;
        return (
          line(
            i % 2 ? mix(45, '#0d4a44') : mix(30, '#0a2f33'),
            4,
            `M${x} 214q-7 -${h * 0.3} 0 -${h * 0.55}t2 -${h * 0.45}`,
          ) + (s > 0 && i % 2 ? circle('#9ff6ff', x + 2, 214 - h, 2.2) : '')
        );
      }) +
      jelly(52, 96, 0.9, 1) +
      (s > 0 ? jelly(346, 100, 1.1, 1) + jelly(24, 146, 0.6, 0.8) : '') +
      (s > 1 ? jelly(84, 32, 0.5, 0.8) + jelly(384, 158, 0.7, 0.9) + jelly(330, 24, 0.4, 0.7) : '') +
      (s > 2 ? jelly(174, 168, 0.5, 0.9) + jelly(238, 172, 0.42, 0.9) : '') +
      many(26 + s * 14, (i) =>
        circle(
          '#dffcff',
          noise(i + 12) * W,
          noise(i + 80) * H,
          0.5 + noise(i) * 1.4,
          `opacity="${0.25 + noise(i + 3) * 0.5}"`,
        ),
      )
    );
  },
  shrine(s) {
    const lamp = (x, y, k) =>
      group(
        `translate(${x} ${y}) scale(${k})`,
        circle('#ffc36a', 0, 0, 16, 'opacity=".28"') +
          path('#ffb44a', 'M-5 -7H5L7 6H-7Z') +
          path('#fff0c0', 'M-2.5 -5H2.5L3.5 5H-3.5Z'),
      );
    const boat = (x, y, k) =>
      lamp(x, y, k) +
      path('#ffc36a', `M${x - 5 * k} ${y + 9 * k}h${10 * k}l${-2 * k} ${16 * k}h${-6 * k}Z`, 'opacity=".28"');
    const gate = (a) =>
      path(mix(66, '#d8402c'), 'M136 62Q200 74 264 62L262 73Q200 84 138 73Z', a) +
      path(mix(50, '#c23a28'), 'M150 92H250V100H150Z', a) +
      path(mix(66, '#d8402c'), 'M158 76H169L166 178H153ZM231 76H242L247 178H234Z', a) +
      path(mix(50, '#c23a28'), 'M194 80H206V93H194Z', a);
    const bough = (f) =>
      group(
        f,
        line(mix(10, '#1d0f18'), 6, 'M-6 -4Q44 20 84 16Q112 14 132 30') +
          line(mix(10, '#1d0f18'), 3, 'M46 14Q60 34 82 40M84 16Q96 4 118 6') +
          many(70, (i) => {
            const x = 18 + noise(i) * 118;
            return circle(
              i % 4 === 0 ? '#ffeef3' : i % 3 ? mix(22, '#ffb9cd') : mix(45, '#e88fae'),
              x,
              14 + (noise(i + 30) - 0.4) * 40 + (x > 100 ? 8 : 0),
              2.4 + noise(i + 60) * 4.6,
            );
          }),
      );
    return (
      blend(mix(34, '#1d1636'), mix(40, '#ffb795'), 0, 0, W, 146) +
      (s > 2
        ? many(4, (i) =>
            line(
              i % 2 ? mix(40, '#8ff0d0') : mix(55, '#d9b0ff'),
              15,
              `M-20 ${28 + i * 12}Q90 ${-14 + i * 14} 200 ${26 + i * 9}T420 ${16 + i * 13}`,
              'opacity=".34"',
            ),
          )
        : '') +
      many(30 + s * 16, (i) =>
        circle('#fff', noise(i + 2) * W, noise(i + 70) * 66, 0.4 + noise(i) * 0.9, 'opacity=".7"'),
      ) +
      glow('#fff3df', 200, 82, 100, 0.6) +
      circle('#fff3df', 200, 82, 44) +
      circle('#f0d9c0', 186, 70, 7, 'opacity=".6"') +
      circle('#f0d9c0', 214, 94, 10, 'opacity=".5"') +
      circle('#f0d9c0', 220, 66, 4, 'opacity=".5"') +
      path(
        mix(40, '#8a6f98'),
        'M0 144V112L46 84L84 118L118 96L160 144ZM400 144V104L352 78L318 114L280 98L240 144Z',
        'opacity=".8"',
      ) +
      path(mix(30, '#54416a'), 'M0 144V128L36 112L80 134L112 144ZM400 144V126L362 108L322 132L288 144Z') +
      blend(mix(40, '#c98a94'), mix(24, '#1c1634'), 0, 144, W, 76) +
      path(
        '#fff3df',
        'M172 150H228L224 154H178ZM166 160H234L228 164H170ZM178 172H224L218 176H184ZM170 186H232L224 190H178Z',
        'opacity=".5"',
      ) +
      group('translate(0 356) scale(1 -1)', gate('opacity=".2"')) +
      gate('') +
      path('#1a0d18', 'M200 69Q234 69 264 62L262 73Q230 79 200 79ZM236 76H242L247 178H240Z', 'opacity=".4"') +
      path(mix(20, '#241628'), 'M130 58Q200 71 270 58L267 65Q200 77 133 65Z') +
      line('#f4e6c8', 2.6, 'M168 104Q200 118 232 104') +
      path('#fff', 'M182 109l5 3l-4 3l5 5l-6 5l-1 -8ZM216 109l-5 3l4 3l-5 5l6 5l1 -8Z') +
      many(4, (i) =>
        path(
          '#fff',
          `M${-40 + i * 130} ${134 + (i % 2) * 12}q40 -9 80 0t80 0q-40 13 -80 6t-80 -6Z`,
          'opacity=".2"',
        ),
      ) +
      (s > 0 ? boat(112, 164, 1) + boat(284, 170, 1.1) + boat(200, 196, 1.2) : '') +
      (s > 1
        ? boat(60, 182, 1.3) +
          boat(340, 188, 1.4) +
          boat(146, 184, 0.9) +
          boat(250, 156, 0.7) +
          boat(82, 152, 0.6)
        : '') +
      (s > 2
        ? many(22, (i) => lamp(16 + noise(i + 9) * 368, 12 + noise(i + 33) * 116, 0.35 + noise(i + 3) * 0.6))
        : '') +
      bough('translate(0 0)') +
      (s > 1 ? bough('translate(400 -6) scale(-1 1)') : '') +
      (s > 0
        ? many(10 + s * 12, (i) =>
            group(
              `translate(${noise(i + 14) * W} ${20 + noise(i + 55) * 185}) rotate(${noise(i) * 180})`,
              path(mix(25, '#ffd3e0'), 'M0 -4Q4 -1 0 4Q-4 -1 0 -4Z'),
            ),
          )
        : '') +
      path(
        mix(8, '#150b18'),
        'M0 220V196Q26 186 56 200T120 212L140 220ZM400 220V198Q370 184 340 202T276 214L262 220Z',
      ) +
      many(16, (i) =>
        line(
          mix(8, '#150b18'),
          1.6,
          `M${i < 8 ? 6 + i * 11 : 306 + (i - 8) * 12} 212q${i % 2 ? 4 : -4} -14 ${i % 2 ? 7 : -5} -${20 + noise(i) * 14}`,
        ),
      )
    );
  },
};

/* Platz und Größe der Figur: x, y, Maßstab */
const SPOT = {
  aura: [200, 88, 0.84],
  sea: [204, 94, 0.84],
  moon: [198, 90, 0.82],
  rune: [208, 92, 0.82],
  blade: [198, 92, 0.82],
  mecha: [200, 92, 0.82],
  lantern: [204, 90, 0.82],
  arena: [200, 98, 0.8],
  crow: [200, 96, 0.82],
  ash: [200, 100, 0.8],
  frost: [194, 90, 0.82],
  grave: [206, 92, 0.82],
};

export const SCENE_IDS = Object.keys(BACKDROPS);

/* Licht: Ränder und Boden dunkel, die Figur bleibt im Hellen */
function grade(id, front) {
  const g = `gr${serial++}`,
    k = GLOOM[id] || 0.55;
  return front
    ? `<linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#06030a" stop-opacity="0"/><stop offset="1" stop-color="#06030a" stop-opacity="${k}"/></linearGradient><rect width="${W}" height="${H}" fill="url(#${g})"/>`
    : `<radialGradient id="${g}" cx=".5" cy=".42" r=".62"><stop offset=".25" stop-color="#06030a" stop-opacity="${k * 0.3}"/><stop offset="1" stop-color="#06030a" stop-opacity="${k + 0.22}"/></radialGradient><rect width="${W}" height="${H}" fill="url(#${g})"/>`;
}
const GLOOM = {
  sea: 0.45,
  blade: 0.5,
  crow: 0.4,
  ash: 0.45,
  frost: 0.4,
  grave: 0.4,
  volcano: 0.25,
  cosmos: 0.2,
  abyss: 0.3,
  shrine: 0.22,
};

/* Welten ohne Eintrag in SPOT haben keine Figur, dort wächst die Landschaft */
export const sceneSvg = (id, stage = 0) =>
  Object.hasOwn(BACKDROPS, id)
    ? `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${BACKDROPS[id](stage)}${grade(id)}${SPOT[id] ? heroSvg(id, stage, ...SPOT[id]) : ''}${grade(id, true)}</svg>`
    : '';

/* Nur die Figur oder die Landschaft, für die Übersicht der Verwandlungen */
export const formSvg = (id, stage) =>
  SPOT[id]
    ? `<svg viewBox="-184 -118 368 308" aria-hidden="true">${heroSvg(id, stage, 0, 0, 1)}</svg>`
    : sceneSvg(id, stage);
