import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { setAudioModeAsync, useAudioPlayer } from 'expo-audio';

const STORAGE_KEY = 'muted';

interface SoundValue {
  muted: boolean;
  toggleMuted: () => void;
}

const SoundContext = createContext<SoundValue | null>(null);

export function SoundProvider({ children }: { children: ReactNode }) {
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    // Suena junto con la música que ya esté puesta, sin cortarla
    setAudioModeAsync({ interruptionMode: 'mixWithOthers' }).catch(() => {});
    AsyncStorage.getItem(STORAGE_KEY)
      .then((value) => setMuted(value === '1'))
      .catch(() => {});
  }, []);

  const value = useMemo(
    () => ({
      muted,
      toggleMuted: () => {
        setMuted(!muted);
        AsyncStorage.setItem(STORAGE_KEY, muted ? '0' : '1').catch(() => {});
      },
    }),
    [muted]
  );

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}

export function useSound() {
  const value = useContext(SoundContext);
  if (!value) throw new Error('useSound debe usarse dentro de SoundProvider');
  return value;
}

/** Sonidos de la ruleta; se detienen solos al salir de la pantalla. */
export function useGameSounds() {
  const { muted } = useSound();
  const spin = useAudioPlayer(require('@/assets/sounds/spin.wav'));
  const win = useAudioPlayer(require('@/assets/sounds/win.wav'));

  useEffect(() => {
    spin.muted = muted;
    win.muted = muted;
  }, [muted, spin, win]);

  return useMemo(() => {
    const replay = (player: typeof spin) => {
      player.seekTo(0).catch(() => {});
      player.play();
    };
    return { playSpin: () => replay(spin), playWin: () => replay(win) };
  }, [spin, win]);
}
