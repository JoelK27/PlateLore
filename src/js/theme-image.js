/* Eigenes Bild der Startseite: aufbereiten, speichern, anzeigen. Es bleibt nur auf diesem Gerät. */
const IMAGE_KEY = 'platelore.image';
const MAX_WIDTH = 1600,
  MAX_HEIGHT = 2000;
const MAX_CHARS = 900000; // Platz im Browser ist knapp, die Trainings gehen vor

/* Seitenverhältnis (Breite durch Höhe) aus dem Kopf der JPEG-Datei */
function jpegRatio(b) {
  for (let i = 2; i < b.length - 9;) {
    const m = b[i + 1];
    if (b[i] !== 0xff) i++;
    else if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m))
      return ((b[i + 7] << 8) | b[i + 8]) / ((b[i + 5] << 8) | b[i + 6]) || 1;
    else i += 2 + ((b[i + 2] << 8) | b[i + 3]);
  }
  return 1;
}

let cached; // { url, ratio }, null ohne Bild, undefined noch nicht gelesen
export function themeImage() {
  if (cached !== undefined) return cached;
  cached = null;
  try {
    const v = localStorage.getItem(IMAGE_KEY) || '';
    if (/^data:image\/jpeg;base64,[\w+/=]+$/.test(v)) {
      const bytes = Uint8Array.from(atob(v.slice(v.indexOf(',') + 1)), (c) => c.charCodeAt(0));
      cached = {
        url: URL.createObjectURL(new Blob([bytes], { type: 'image/jpeg' })),
        ratio: jpegRatio(bytes),
      };
    }
  } catch (e) {}
  return cached;
}

function forget() {
  if (cached) URL.revokeObjectURL(cached.url);
  cached = undefined;
}

export function removeThemeImage() {
  try {
    localStorage.removeItem(IMAGE_KEY);
  } catch (e) {}
  forget();
}

function draw(img, scale) {
  const c = document.createElement('canvas'),
    x = c.getContext('2d');
  c.width = Math.max(1, Math.round(img.naturalWidth * scale));
  c.height = Math.max(1, Math.round(img.naturalHeight * scale));
  x.imageSmoothingQuality = 'high';
  x.drawImage(img, 0, 0, c.width, c.height);
  return [c, x];
}

/* JPEG kennt keine Transparenz: heller Grund für dunkle Motive, dunkler für helle */
function groundColor(img) {
  const [c, x] = draw(img, Math.min(1, 40 / Math.max(img.naturalWidth, img.naturalHeight))),
    d = x.getImageData(0, 0, c.width, c.height).data;
  let light = 0,
    weight = 0;
  for (let i = 0; i < d.length; i += 4) {
    light += (d[i] * 0.3 + d[i + 1] * 0.6 + d[i + 2] * 0.1) * d[i + 3];
    weight += d[i + 3];
  }
  return light / (weight || 1) < 128 ? '#f1f0ec' : '#17181c';
}

/* So scharf wie möglich speichern: erst Qualität, dann Größe senken, bis es passt */
function encode(img, limit) {
  let scale = Math.min(1, MAX_WIDTH / img.naturalWidth, MAX_HEIGHT / img.naturalHeight);
  const ground = groundColor(img);
  for (;;) {
    const [c, x] = draw(img, scale);
    x.globalCompositeOperation = 'destination-over';
    x.fillStyle = ground;
    x.fillRect(0, 0, c.width, c.height);
    for (const q of [0.92, 0.86, 0.8]) {
      const v = c.toDataURL('image/jpeg', q);
      if (v.length <= limit) return v;
    }
    scale *= 0.8;
  }
}

/* Liefert das Seitenverhältnis; scheitert mit 'format' oder 'space' */
export async function storeThemeImage(file) {
  const img = new Image(),
    url = URL.createObjectURL(file);
  try {
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = () => reject(new Error('format'));
      img.src = url;
    });
    if (!img.naturalWidth) throw new Error('format');
    for (let limit = MAX_CHARS; ; limit /= 2)
      try {
        localStorage.setItem(IMAGE_KEY, encode(img, limit));
        break;
      } catch (e) {
        if (limit < MAX_CHARS / 8) throw new Error('space');
      }
    forget();
    return themeImage().ratio;
  } finally {
    URL.revokeObjectURL(url);
  }
}

/* x, y: Lage im Rahmen von 0 bis 1; z: 0 = ganzes Bild, 1 = füllt den Rahmen, darüber vergrößert */
export const cropVars = (t) => `--x:${t.x};--y:${t.y};--z:${t.z}`;
export const imageHtml = (t, { url, ratio }) =>
  `<span class="oi${t.z < 1 ? ' whole' : ''}" style="--ar:${ratio.toFixed(4)};${cropVars(t)}"><img class="bg" src="${url}" alt=""><img class="im" src="${url}" alt="" draggable="false"></span>`;
