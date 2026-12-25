const AudioContextClass = typeof window !== 'undefined' ? (window.AudioContext || window.webkitAudioContext) : null;

let audioContext = null;
let audioUnavailable = false;

function ensureAudioContext() {
  if (audioUnavailable || !AudioContextClass) {
    audioUnavailable = true;
    return null;
  }
  if (!audioContext) {
    try {
      audioContext = new AudioContextClass();
    } catch {
      audioUnavailable = true;
      return null;
    }
  }
  if (audioContext.state === 'suspended') {
    audioContext.resume().catch(() => {});
  }
  return audioContext;
}

export function unlockAudio() {
  ensureAudioContext();
}

function playTone(frequency, startTime, duration, type = 'sine', volume = 0.2) {
  const ctx = ensureAudioContext();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, startTime);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(startTime);
  osc.stop(startTime + duration);
}

export function playCorrectRing() {
  const ctx = ensureAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  playTone(880, now, 0.22, 'triangle', 0.18);
  playTone(1318.51, now + 0.04, 0.26, 'sine', 0.1);
}

export function playWobbleBonk() {
  const ctx = ensureAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  playTone(174.61, now, 0.18, 'triangle', 0.24);
  playTone(130.81, now + 0.03, 0.2, 'sine', 0.16);
}

export function playSunriseChime() {
  const ctx = ensureAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const notes = [
    { freq: 523.25, delay: 0, dur: 0.55 },
    { freq: 659.25, delay: 0.18, dur: 0.55 },
    { freq: 783.99, delay: 0.36, dur: 0.8 },
  ];

  notes.forEach((n) => {
    playTone(n.freq, now + n.delay, n.dur, 'sine', 0.2);
    playTone(n.freq * 2, now + n.delay, n.dur * 0.5, 'sine', 0.05);
  });
}
