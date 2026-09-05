// Audio synthesizer for educational feedback using Web Audio API
// No external MP3 files needed - 100% reliable, zero network latency, offline capable

let audioCtx: AudioContext | null = null;
let isSoundMuted = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    if (!audioCtx) {
      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtxClass) {
        audioCtx = new AudioCtxClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  } catch (e) {
    console.warn('Web Audio not supported or failed to initialize', e);
    return null;
  }
}

export function isAudioMuted(): boolean {
  return isSoundMuted;
}

export function setAudioMuted(muted: boolean): void {
  isSoundMuted = muted;
  try {
    localStorage.setItem('toan8_sound_muted', muted ? '1' : '0');
  } catch {
    // ignore
  }
}

// Check saved preference
if (typeof window !== 'undefined') {
  try {
    isSoundMuted = localStorage.getItem('toan8_sound_muted') === '1';
  } catch {
    isSoundMuted = false;
  }
}

/**
 * Play cheerful applause and celebratory fanfare when answering correctly
 */
export function playApplauseSound(): void {
  if (isSoundMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // 1. Triumphant bright fanfare arpeggio (C5 -> E5 -> G5 -> C6)
  const notes = [
    { freq: 523.25, time: 0.0, dur: 0.15 }, // C5
    { freq: 659.25, time: 0.1, dur: 0.15 }, // E5
    { freq: 783.99, time: 0.2, dur: 0.18 }, // G5
    { freq: 1046.50, time: 0.32, dur: 0.6 }, // C6
  ];

  notes.forEach(({ freq, time, dur }) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now + time);

    gain.gain.setValueAtTime(0, now + time);
    gain.gain.linearRampToValueAtTime(0.18, now + time + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + time + dur);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now + time);
    osc.stop(now + time + dur + 0.05);
  });

  // 2. Crowd Clapping / Applause sound simulation using filtered noise bursts
  const clapCount = 18;
  for (let i = 0; i < clapCount; i++) {
    const clapTime = now + 0.15 + (i * 0.065) + (Math.random() * 0.03);
    createSingleClap(ctx, clapTime);
  }
}

function createSingleClap(ctx: AudioContext, startTime: number) {
  const bufferSize = ctx.sampleRate * 0.05; // 50ms noise
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  for (let j = 0; j < bufferSize; j++) {
    // Pinkish/white noise
    data[j] = (Math.random() * 2 - 1) * Math.exp(-j / (bufferSize * 0.3));
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const bandpass = ctx.createBiquadFilter();
  bandpass.type = 'bandpass';
  bandpass.frequency.setValueAtTime(1100 + Math.random() * 400, startTime);
  bandpass.Q.setValueAtTime(2.5, startTime);

  const gain = ctx.createGain();
  const volume = 0.1 + Math.random() * 0.08;
  gain.gain.setValueAtTime(volume, startTime);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.045);

  noise.connect(bandpass);
  bandpass.connect(gain);
  gain.connect(ctx.destination);

  noise.start(startTime);
  noise.stop(startTime + 0.05);
}

/**
 * Play gentle, encouraging musical melody when answering incorrectly
 * Warm, uplifting chord progression that motivates the student to keep trying
 */
export function playEncouragingSound(): void {
  if (isSoundMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Gentle, uplifting sequence (warm marimba/rhodes chime: G4 -> A4 -> B4 -> D5)
  // Invoking feeling of: "Cố lên, không sao đâu!"
  const melody = [
    { freq: 392.00, time: 0.0, dur: 0.3, vol: 0.14 }, // G4
    { freq: 440.00, time: 0.22, dur: 0.35, vol: 0.14 }, // A4
    { freq: 493.88, time: 0.44, dur: 0.4, vol: 0.15 }, // B4
    { freq: 587.33, time: 0.70, dur: 0.65, vol: 0.16 }, // D5
  ];

  melody.forEach(({ freq, time, dur, vol }) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    // Warm sine wave with subtle harmonic
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + time);

    gain.gain.setValueAtTime(0, now + time);
    gain.gain.linearRampToValueAtTime(vol, now + time + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, now + time + dur);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now + time);
    osc.stop(now + time + dur + 0.05);
  });
}
