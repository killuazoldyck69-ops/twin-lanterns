// Tiny synthesized sound effects — no audio files, no network.
// Every voice runs through a master gain -> gentle compressor chain,
// with a short feedback-delay "hall" send so chimes bloom instead of
// beeping. Noise is generated in a buffer for whooshes and sparkles.
let ctx = null;
let master = null;
let hall = null;
let enabled = true;
let noiseBuffer = null;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.knee.value = 24;
    comp.ratio.value = 6;
    comp.connect(ctx.destination);
    master = ctx.createGain();
    master.gain.value = 0.9;
    master.connect(comp);
    // Feedback delay as a cheap, warm room.
    const delay = ctx.createDelay(0.6);
    delay.delayTime.value = 0.16;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.32;
    const dampen = ctx.createBiquadFilter();
    dampen.type = 'lowpass';
    dampen.frequency.value = 2200;
    const wet = ctx.createGain();
    wet.gain.value = 0.22;
    delay.connect(dampen).connect(feedback).connect(delay);
    delay.connect(wet).connect(master);
    hall = delay;
    // One second of white noise, reused by every noise voice.
    noiseBuffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, length, type = 'sine', volume = 0.16, slideTo = null) {
  if (!enabled) return;
  const ac = ensureContext();
  if (!ac) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  const t = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + length);
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(volume, t + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(gain);
  gain.connect(master);
  gain.connect(hall);
  osc.start(t);
  osc.stop(t + length + 0.05);
}

// Filtered noise burst: whooshes, splashes, sparkle dust.
function noise(start, length, volume, filterType, freqFrom, freqTo) {
  if (!enabled) return;
  const ac = ensureContext();
  if (!ac) return;
  const src = ac.createBufferSource();
  src.buffer = noiseBuffer;
  src.loop = true;
  const filter = ac.createBiquadFilter();
  filter.type = filterType;
  const t = ac.currentTime + start;
  filter.frequency.setValueAtTime(freqFrom, t);
  filter.frequency.exponentialRampToValueAtTime(Math.max(40, freqTo), t + length);
  const gain = ac.createGain();
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(volume, t + length * 0.25);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
  src.connect(filter).connect(gain);
  gain.connect(master);
  gain.connect(hall);
  src.start(t, Math.random() * 0.5);
  src.stop(t + length + 0.05);
}

export function setSoundEnabled(on) { enabled = on; if (on) ensureContext(); }
export function soundEnabled() { return enabled; }

// A find climbs a pentatonic ladder with the streak, topped with a
// harmonic shimmer and a pinch of sparkle dust.
export function playFound(streak) {
  const ladder = [660, 740, 831, 880, 988, 1109, 1245, 1319, 1480];
  const base = ladder[Math.min(streak, ladder.length - 1)];
  tone(base, 0, 0.24, 'sine', 0.18);
  tone(base * 1.5, 0.06, 0.32, 'sine', 0.15);
  tone(base * 2, 0.12, 0.4, 'triangle', 0.11);
  tone(base * 3, 0.12, 0.3, 'sine', 0.04);
  noise(0.02, 0.28, 0.035, 'highpass', 5000, 9000);
}
export function playMiss() {
  tone(210, 0, 0.22, 'sawtooth', 0.055, 150);
  tone(150, 0.08, 0.28, 'sawtooth', 0.05, 105);
  noise(0, 0.18, 0.05, 'lowpass', 900, 240);
}
export function playAlready() {
  tone(520, 0, 0.1, 'triangle', 0.08);
  tone(520, 0.11, 0.12, 'triangle', 0.08);
}
export function playHint() {
  noise(0, 0.45, 0.05, 'bandpass', 700, 3400);
  tone(1180, 0.05, 0.18, 'triangle', 0.11);
  tone(1560, 0.16, 0.26, 'triangle', 0.1);
  tone(2093, 0.27, 0.34, 'sine', 0.07);
}
export function playWin() {
  [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => {
    tone(f, i * 0.11, 0.5, 'triangle', 0.15);
    tone(f * 2, i * 0.11, 0.34, 'sine', 0.045);
  });
  // Warm closing chord under the arpeggio's tail.
  [262, 392, 523].forEach((f) => tone(f, 0.55, 0.9, 'sine', 0.07));
  noise(0.3, 0.7, 0.03, 'highpass', 6000, 10000);
}
export function playLose() {
  [392, 330, 262, 196].forEach((f, i) => tone(f, i * 0.17, 0.45, 'sine', 0.13));
  noise(0, 0.6, 0.025, 'lowpass', 600, 160);
}
export function playClick() {
  tone(880, 0, 0.08, 'triangle', 0.07);
  tone(1320, 0.02, 0.06, 'sine', 0.03);
}
export function playTick(final = false) {
  tone(final ? 1320 : 990, 0, final ? 0.16 : 0.07, 'square', final ? 0.06 : 0.035);
}
export function playZoom(on) {
  noise(0, 0.22, 0.045, 'bandpass', on ? 500 : 2600, on ? 2600 : 500);
  tone(on ? 740 : 520, 0.02, 0.12, 'sine', 0.05);
}
