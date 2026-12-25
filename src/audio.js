let audioContext = null;

function getAudioContext() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioContext;
}

export function unlockAudio() {
  const ctx = getAudioContext();
  if (ctx.state === 'suspended') {
    ctx.resume();
  }
}

function tone(frequency, duration, type = 'sine', volume = 0.2, delay = 0) {
  const ctx = getAudioContext();
  const startTime = ctx.currentTime + delay;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0, startTime);
  gain.gain.linearRampToValueAtTime(volume, startTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
  oscillator.connect(gain);
  gain.connect(ctx.destination);
  oscillator.start(startTime);
  oscillator.stop(startTime + duration + 0.05);
}

export function playCorrectRing() {
  tone(880, 0.18, 'sine', 0.2);
  tone(1320, 0.12, 'sine', 0.15, 0.08);
}

export function playWobbleBonk() {
  tone(220, 0.22, 'triangle', 0.3);
  tone(160, 0.2, 'sine', 0.25, 0.05);
}

export function playSunriseChime() {
  const notes = [523.25, 659.25, 783.99];
  notes.forEach((freq, i) => tone(freq, 0.5, 'sine', 0.25, i * 0.25));
}
