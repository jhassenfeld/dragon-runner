import { useState, useCallback } from 'react';

export interface GameState {
  highestLevel: number;
  lifetimeCoins: number;
  soundEnabled: boolean;
}

const STORAGE_KEY = 'dragon-runner-state';

function loadState(): GameState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return { highestLevel: 1, lifetimeCoins: 0, soundEnabled: true };
}

function saveState(state: GameState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

export function useGameState() {
  const [state, setState] = useState<GameState>(loadState);

  const updateHighestLevel = useCallback((level: number) => {
    setState((prev) => {
      if (level > prev.highestLevel) {
        const next = { ...prev, highestLevel: level };
        saveState(next);
        return next;
      }
      return prev;
    });
  }, []);

  const addCoins = useCallback((coins: number) => {
    setState((prev) => {
      const next = { ...prev, lifetimeCoins: prev.lifetimeCoins + coins };
      saveState(next);
      return next;
    });
  }, []);

  const toggleSound = useCallback(() => {
    setState((prev) => {
      const next = { ...prev, soundEnabled: !prev.soundEnabled };
      saveState(next);
      return next;
    });
  }, []);

  return { state, updateHighestLevel, addCoins, toggleSound };
}
