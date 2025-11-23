import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { storage, GameState, Settings, Profile } from '@/utils/storage';
import { soundManager } from '@/utils/soundManager';

interface GameContextType {
  gameState: GameState;
  settings: Settings;
  profile: Profile;
  updateGameState: (state: Partial<GameState>) => Promise<void>;
  updateSettings: (settings: Partial<Settings>) => Promise<void>;
  updateProfile: (profile: Partial<Profile>) => Promise<void>;
  resetProgress: () => Promise<void>;
  loaded: boolean;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export function GameProvider({ children }: { children: ReactNode }) {
  const [gameState, setGameState] = useState<GameState>({
    level: 1,
    totalFaith: 0,
    disciplesUnlocked: [],
  });
  const [settings, setSettings] = useState<Settings>({
    storyEnabled: true,
    soundEnabled: true,
    hapticsEnabled: true,
    tutorialCompleted: false,
  });
  const [profile, setProfile] = useState<Profile>({
    displayName: 'Disciple',
    avatar: 'halo',
  });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    loadData();
    soundManager.initialize();
    
    return () => {
      soundManager.cleanup();
    };
  }, []);

  async function loadData() {
    const [savedGame, savedSettings, savedProfile] = await Promise.all([
      storage.getGameState(),
      storage.getSettings(),
      storage.getProfile(),
    ]);

    if (savedGame) {
      setGameState(savedGame);
    }
    setSettings(savedSettings);
    setProfile(savedProfile);
    soundManager.setEnabled(savedSettings.soundEnabled);
    setLoaded(true);
  }

  async function updateGameState(updates: Partial<GameState>) {
    const newState = { ...gameState, ...updates };
    setGameState(newState);
    await storage.saveGameState(newState);
  }

  async function updateSettings(updates: Partial<Settings>) {
    const newSettings = { ...settings, ...updates };
    setSettings(newSettings);
    await storage.saveSettings(newSettings);
    
    if ('soundEnabled' in updates) {
      soundManager.setEnabled(updates.soundEnabled!);
    }
  }

  async function updateProfile(updates: Partial<Profile>) {
    const newProfile = { ...profile, ...updates };
    setProfile(newProfile);
    await storage.saveProfile(newProfile);
  }

  async function resetProgress() {
    const newState: GameState = {
      level: 1,
      totalFaith: 0,
      disciplesUnlocked: [],
    };
    setGameState(newState);
    await storage.resetProgress();
  }

  return (
    <GameContext.Provider
      value={{
        gameState,
        settings,
        profile,
        updateGameState,
        updateSettings,
        updateProfile,
        resetProgress,
        loaded,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within GameProvider');
  }
  return context;
}
