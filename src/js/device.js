/* Ton, Vibration, Bildschirm anlassen */
import { state } from './state.js';

export let actx = null;

export let lock = null;

export function unlockAudio() {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state !== 'running') actx.resume();
  } catch (e) {}
}

export function playBeep() {
  if (state.set.vib && navigator.vibrate)
    try {
      navigator.vibrate([200, 100, 200]);
    } catch (e) {}
  if (state.set.snd && actx)
    try {
      [784, 784, 1046].forEach((f, i) => {
        const o = actx.createOscillator(),
          g = actx.createGain(),
          t = actx.currentTime + i * 0.25;
        o.frequency.value = f;
        o.connect(g);
        g.connect(actx.destination);
        g.gain.setValueAtTime(0.001, t);
        g.gain.exponentialRampToValueAtTime(0.4, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
        o.start(t);
        o.stop(t + 0.22);
      });
    } catch (e) {}
}

export async function keepScreenOn() {
  if (state.set.wl && state.run && navigator.wakeLock)
    try {
      lock = await navigator.wakeLock.request('screen');
    } catch (e) {}
}
