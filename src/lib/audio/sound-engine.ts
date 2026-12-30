"use client";

/**
 * Moteur sonore Web Audio API — 0 fichier externe, 0 latence, inspiré des sonorités chaudes (marimba / balafon).
 * Protégé contre toutes les exceptions navigateur (Safari, mode privé, autoplay bloqué).
 */

export type SoundEffect =
  | "click"
  | "tile"
  | "correct"
  | "wrong"
  | "tick"
  | "victory"
  | "levelUp";

const SOUND_STORAGE_KEY = "koburou_sound_enabled";

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  try {
    const AudioCtxClass =
      window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtxClass) return null;
    if (!audioCtx) {
      audioCtx = new AudioCtxClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  } catch {
    return null;
  }
}

export function isSoundEnabled(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const saved = window.localStorage.getItem(SOUND_STORAGE_KEY);
    return saved === null ? true : saved === "true";
  } catch {
    return true;
  }
}

export function setSoundEnabledStorage(enabled: boolean): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SOUND_STORAGE_KEY, String(enabled));
  } catch {
    // Mode navigation privée
  }
}

function playTone(
  ctx: AudioContext,
  freq: number,
  startTime: number,
  duration: number,
  type: OscillatorType = "triangle",
  peakGain = 0.14
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);

  // Enveloppe douce façon marimba/balafon (attaque rapide, extinction naturelle)
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

export function playGameSound(effect: SoundEffect): void {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;

    switch (effect) {
      case "click":
        // Tap boisé léger
        playTone(ctx, 520, now, 0.06, "triangle", 0.08);
        break;

      case "tile":
        // Pop lumineux de dévoilement de tuile Photo Mystère
        playTone(ctx, 440, now, 0.07, "sine", 0.09);
        playTone(ctx, 660, now + 0.04, 0.08, "triangle", 0.09);
        break;

      case "tick":
        // Tic-tac discret des 5 dernières secondes
        playTone(ctx, 880, now, 0.045, "sine", 0.06);
        break;

      case "correct":
        // Accord joyeux montant (Do5 -> Mi5 -> Sol5)
        playTone(ctx, 523.25, now, 0.16, "triangle", 0.14);
        playTone(ctx, 659.25, now + 0.07, 0.18, "triangle", 0.14);
        playTone(ctx, 783.99, now + 0.14, 0.26, "sine", 0.13);
        break;

      case "wrong":
        // Double note douce descendante (jamais agressive)
        playTone(ctx, 311.13, now, 0.16, "triangle", 0.11);
        playTone(ctx, 246.94, now + 0.11, 0.24, "sine", 0.1);
        break;

      case "victory":
        // Fanfare de victoire (Do5 -> Mi5 -> Sol5 -> Do6)
        playTone(ctx, 523.25, now, 0.15, "triangle", 0.14);
        playTone(ctx, 659.25, now + 0.1, 0.15, "triangle", 0.14);
        playTone(ctx, 783.99, now + 0.2, 0.18, "triangle", 0.15);
        playTone(ctx, 1046.5, now + 0.32, 0.45, "triangle", 0.16);
        playTone(ctx, 523.25, now + 0.32, 0.45, "sine", 0.09);
        break;

      case "levelUp":
        // Arpège brillant d'accomplissement / bonus circuit
        playTone(ctx, 440, now, 0.14, "triangle", 0.12);
        playTone(ctx, 554.37, now + 0.08, 0.14, "triangle", 0.12);
        playTone(ctx, 659.25, now + 0.16, 0.16, "triangle", 0.13);
        playTone(ctx, 880, now + 0.24, 0.38, "sine", 0.15);
        break;
    }
  } catch {
    // Ne jamais bloquer l'interface en cas d'erreur audio
  }
}
