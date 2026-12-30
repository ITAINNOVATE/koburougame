"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import {
  isSoundEnabled,
  setSoundEnabledStorage,
  playGameSound,
  SoundEffect,
} from "@/lib/audio/sound-engine";

interface SoundContextType {
  soundEnabled: boolean;
  toggleSound: () => void;
  setSoundEnabled: (value: boolean) => void;
  playSound: (effect: SoundEffect) => void;
}

const SoundContext = createContext<SoundContextType | undefined>(undefined);

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [soundEnabled, setSoundEnabledState] = useState(true);

  useEffect(() => {
    setSoundEnabledState(isSoundEnabled());
  }, []);

  const setSoundEnabled = useCallback((value: boolean) => {
    setSoundEnabledState(value);
    setSoundEnabledStorage(value);
    if (value) {
      playGameSound("click");
    }
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabledState((prev) => {
      const next = !prev;
      setSoundEnabledStorage(next);
      if (next) {
        playGameSound("click");
      }
      return next;
    });
  }, []);

  const playSound = useCallback(
    (effect: SoundEffect) => {
      if (!soundEnabled) return;
      playGameSound(effect);
    },
    [soundEnabled]
  );

  const value = useMemo(
    () => ({ soundEnabled, toggleSound, setSoundEnabled, playSound }),
    [soundEnabled, toggleSound, setSoundEnabled, playSound]
  );

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}

export function useSound() {
  const ctx = useContext(SoundContext);
  if (!ctx) {
    return {
      soundEnabled: true,
      toggleSound: () => {},
      setSoundEnabled: () => {},
      playSound: (effect: SoundEffect) => playGameSound(effect),
    };
  }
  return ctx;
}
