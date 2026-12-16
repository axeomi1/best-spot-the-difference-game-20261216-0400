// WebAudio synth blips — no audio files, everything is oscillators.
// The context is created lazily on the first user gesture.
let ctx = null;
let muted = false;

export function setMuted(m) { muted = m; }
export function isMuted() { return muted; }

function ac() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); }
    catch { return null; }
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, type = 'sine', vol = 0.16, slideTo = null, delay = 0) {
  if (muted) return;
  const a = ac();
  if (!a) return;
  const t0 = a.currentTime + delay;
  const osc = a.createOscillator();
  const gain = a.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  gain.gain.setValueAtTime(vol, t0);
  gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  osc.connect(gain).connect(a.destination);
  osc.start(t0); osc.stop(t0 + dur + 0.02);
}

export const sfx = {
  click: () => tone(660, 0.07, 'triangle', 0.1),
  find(combo = 1) {
    const base = 523 * Math.pow(1.059, Math.min(combo, 8));
    tone(base, 0.14, 'triangle', 0.18);
    tone(base * 1.5, 0.2, 'sine', 0.16, null, 0.07);
  },
  miss: () => tone(196, 0.22, 'sawtooth', 0.07, 147),
  hint: () => { tone(880, 0.16, 'sine', 0.12, 1320); },
  clear() {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.34, 'triangle', 0.17, null, i * 0.11));
  },
  fanfare() {
    [392, 523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.42, 'triangle', 0.16, null, i * 0.12));
  },
  tick: () => tone(1175, 0.05, 'square', 0.05),
  gameover: () => { tone(392, 0.3, 'triangle', 0.14); tone(311, 0.42, 'triangle', 0.14, null, 0.22); },
};
