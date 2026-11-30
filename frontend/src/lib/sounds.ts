let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;

  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }
  return audioCtx;
}

function playTone(
  ctx: AudioContext,
  frequency: number,
  startOffset: number,
  duration: number,
  type: OscillatorType,
  peakGain: number,
): void {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

/**
 * Sonido alegre de dos notas ascendentes al responder correctamente.
 */
export function playCorrectSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  playTone(ctx, 523.25, 0, 0.13, 'sine', 0.18); // Do5
  playTone(ctx, 659.25, 0.09, 0.18, 'sine', 0.2); // Mi5
  playTone(ctx, 783.99, 0.18, 0.24, 'sine', 0.16); // Sol5
}

/**
 * Sonido suave descendente al responder de forma incorrecta.
 */
export function playIncorrectSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  playTone(ctx, 220, 0, 0.16, 'triangle', 0.18); // La3
  playTone(ctx, 164.81, 0.12, 0.26, 'triangle', 0.2); // Mi3
}
