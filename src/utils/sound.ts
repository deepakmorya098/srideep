// Gentle synthesized Web Audio chimes so no external audio files are needed.

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq: number, startOffset: number, duration: number, peakGain: number) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, ctx.currentTime + startOffset);

  gain.gain.setValueAtTime(0.0001, ctx.currentTime + startOffset);
  gain.gain.exponentialRampToValueAtTime(peakGain, ctx.currentTime + startOffset + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + startOffset + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime + startOffset);
  osc.stop(ctx.currentTime + startOffset + duration + 0.05);
}

export function playSoftChime(enabled: boolean) {
  if (!enabled) return;
  // Warm major ninth arpeggio (D4, F#4, A4, C#5, E5)
  const notes = [293.66, 369.99, 440.0, 554.37, 659.25];
  notes.forEach((n, idx) => playTone(n, idx * 0.09, 1.4, 0.045));
}

export function playKissPop(enabled: boolean) {
  if (!enabled) return;
  playTone(587.33, 0, 0.45, 0.05);
  playTone(880.0, 0.07, 0.8, 0.035);
}

export function playTempleBlessing(enabled: boolean) {
  if (!enabled) return;
  // Gentle serene bell tone
  playTone(523.25, 0, 2.2, 0.045);
  playTone(1046.5, 0, 1.5, 0.015);
  playTone(783.99, 0.14, 1.9, 0.025);
}
