let audioCtx = null;

function getAudioCtx() {
  if (!audioCtx && typeof window !== 'undefined') {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(ctx, freq1, freq2, dur, wave = 'sine', vol = 0.12, delay = 0) {
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = wave;
  osc.frequency.setValueAtTime(freq1, now + delay);
  osc.frequency.exponentialRampToValueAtTime(freq2, now + delay + dur);
  gain.gain.setValueAtTime(0.0008, now + delay);
  gain.gain.linearRampToValueAtTime(vol, now + delay + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + delay + dur);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now + delay);
  osc.stop(now + delay + dur + 0.03);
}

/**
 * Soft, non-startling warm chime when Focus reaches 00:00 and enters Overtime Flow.
 */
export function playGentleFlowChime(enabled = true) {
  if (!enabled) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  playTone(ctx, 523.25, 523.25, 0.45, 'sine', 0.06, 0);
  playTone(ctx, 659.25, 659.25, 0.55, 'sine', 0.055, 0.18);
  playTone(ctx, 783.99, 783.99, 0.7, 'sine', 0.045, 0.36);
}

/**
 * Crispy multi-crunch sound when feeding a biscuit to Bun Bun.
 */
export function playCrunchSound(enabled = true) {
  if (!enabled) return;
  const ctx = getAudioCtx();
  if (!ctx) return;

  const crunchBurst = (delay) => {
    const bufferSize = Math.floor(ctx.sampleRate * 0.06);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1800 + Math.random() * 500;
    filter.Q.value = 1.4;

    const gain = ctx.createGain();
    gain.gain.value = 0.18;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(ctx.currentTime + delay);
  };

  crunchBurst(0);
  crunchBurst(0.11);
  crunchBurst(0.22);
  playTone(ctx, 660, 880, 0.14, 'sine', 0.09, 0.28);
}

export function playPokeSound(type, enabled = true) {
  if (!enabled) return;
  const ctx = getAudioCtx();
  if (!ctx) return;

  if (type === 'nose') {
    playTone(ctx, 520, 780, 0.11, 'sine', 0.13);
  } else if (type === 'ear-l' || type === 'ear-r') {
    playTone(ctx, 420, 620, 0.09, 'triangle', 0.12);
    playTone(ctx, 620, 480, 0.1, 'triangle', 0.09, 0.07);
  } else if (type === 'cheek') {
    playTone(ctx, 587, 659, 0.16, 'sine', 0.1);
    playTone(ctx, 880, 987, 0.18, 'sine', 0.075, 0.05);
  } else if (type === 'belly') {
    playTone(ctx, 523, 659, 0.08, 'sine', 0.12, 0);
    playTone(ctx, 659, 784, 0.08, 'sine', 0.12, 0.07);
    playTone(ctx, 784, 1046, 0.12, 'sine', 0.11, 0.14);
  } else if (type === 'grumpy') {
    playTone(ctx, 310, 210, 0.13, 'triangle', 0.15, 0);
    playTone(ctx, 260, 175, 0.16, 'triangle', 0.14, 0.12);
  }
}

/**
 * Pronounce an English vocabulary word via Web Speech API.
 */
export function speakWord(word) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(word);
    utter.lang = 'en-US';
    utter.rate = 0.92;
    window.speechSynthesis.speak(utter);
    return true;
  } catch {
    return false;
  }
}
