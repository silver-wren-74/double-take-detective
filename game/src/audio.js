// Original WebAudio bleeps — no samples. A rising arpeggio for a find
// (higher with the streak), a low buzz for a wrong mark, a tick under
// ten seconds, and a little fanfare when a case closes.
let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.12) {
  const ac = ensure(); if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  const t = ac.currentTime + start;
  amp.gain.setValueAtTime(gain, t);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t); osc.stop(t + dur + 0.02);
}

export function playFind(streak) {
  const base = 523 * Math.pow(2, Math.min(4, streak - 1) / 12);
  tone(base, 0, 0.16, 'triangle', 0.14);
  tone(base * 1.25, 0.07, 0.16, 'triangle', 0.14);
  tone(base * 1.5, 0.14, 0.24, 'triangle', 0.16);
}
export function playWrong() { tone(140, 0, 0.22, 'sawtooth', 0.07); tone(110, 0.05, 0.24, 'sawtooth', 0.06); }
export function playHint() { tone(880, 0, 0.14, 'sine', 0.1); tone(1174, 0.1, 0.2, 'sine', 0.1); }
export function playTick() { tone(1046, 0, 0.06, 'square', 0.045); }
export function playClick() { tone(660, 0, 0.07, 'triangle', 0.08); }
export function playWin() {
  [523, 659, 784, 1046, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.3, 'triangle', 0.14));
}
export function playLose() { [392, 330, 262, 196].forEach((f, i) => tone(f, i * 0.18, 0.32, 'triangle', 0.11)); }
