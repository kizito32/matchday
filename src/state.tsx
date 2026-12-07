import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react';
import { ACHIEVEMENTS, START_UNLOCKED, type Achievement } from './data';
import { chime, setMuted } from './audio';

interface Game {
  sound: boolean;
  setSound: (on: boolean) => void;
  unlocked: ReadonlySet<string>;
  unlock: (id: string) => void;
  toast: Achievement | null;
}

const GameContext = createContext<Game | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [sound, setSoundState] = useState(false);
  const [unlocked, setUnlocked] = useState<ReadonlySet<string>>(() => new Set(START_UNLOCKED));
  const [toast, setToast] = useState<Achievement | null>(null);
  const seen = useRef(new Set<string>(START_UNLOCKED));
  const toastTimer = useRef<number | undefined>(undefined);

  const setSound = useCallback((on: boolean) => {
    setMuted(!on);
    setSoundState(on);
  }, []);

  const unlock = useCallback((id: string) => {
    if (seen.current.has(id)) return;
    const found = ACHIEVEMENTS.find((a) => a.id === id);
    if (!found) return;
    seen.current.add(id);
    setUnlocked((prev) => new Set(prev).add(id));
    setToast(found);
    chime();
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3600);
  }, []);

  const value = useMemo(() => ({ sound, setSound, unlocked, unlock, toast }), [sound, setSound, unlocked, unlock, toast]);
  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame(): Game {
  const g = useContext(GameContext);
  if (!g) throw new Error('useGame must be used inside GameProvider');
  return g;
}
