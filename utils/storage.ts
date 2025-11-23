import AsyncStorage from '@react-native-async-storage/async-storage';
import type { GameStatistics } from './achievements';

const STORAGE_KEYS = {
  GAME_STATE: '@power_of_light:game_state',
  SETTINGS: '@power_of_light:settings',
  PROFILE: '@power_of_light:profile',
  STATISTICS: '@power_of_light:statistics',
};

export interface GameState {
  level: number;
  totalFaith: number;
  disciplesUnlocked: string[];
}

export interface Settings {
  storyEnabled: boolean;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  tutorialCompleted: boolean;
}

export interface Profile {
  displayName: string;
  avatar: 'halo' | 'dove' | 'cross';
}

export const storage = {
  async getGameState(): Promise<GameState | null> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.GAME_STATE);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error loading game state:', error);
      return null;
    }
  },

  async saveGameState(state: GameState): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.GAME_STATE, JSON.stringify(state));
    } catch (error) {
      console.error('Error saving game state:', error);
    }
  },

  async getSettings(): Promise<Settings> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.SETTINGS);
      return data ? JSON.parse(data) : { storyEnabled: true, soundEnabled: true, hapticsEnabled: true, tutorialCompleted: false };
    } catch (error) {
      console.error('Error loading settings:', error);
      return { storyEnabled: true, soundEnabled: true, hapticsEnabled: true, tutorialCompleted: false };
    }
  },

  async saveSettings(settings: Settings): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  },

  async getProfile(): Promise<Profile> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.PROFILE);
      return data ? JSON.parse(data) : { displayName: 'Disciple', avatar: 'halo' };
    } catch (error) {
      console.error('Error loading profile:', error);
      return { displayName: 'Disciple', avatar: 'halo' };
    }
  },

  async saveProfile(profile: Profile): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
    } catch (error) {
      console.error('Error saving profile:', error);
    }
  },

  async resetProgress(): Promise<void> {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.GAME_STATE);
    } catch (error) {
      console.error('Error resetting progress:', error);
    }
  },

  async getStatistics(): Promise<GameStatistics> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.STATISTICS);
      return data ? JSON.parse(data) : {
        totalEnemiesDefeated: 0,
        totalAbilitiesUsed: 0,
        totalFaithGained: 0,
        totalWavesCompleted: 0,
        highestLevelReached: 1,
        totalPlayTime: 0,
        shadowsDefeated: 0,
        peopleLiberated: 0,
        bossesDefeated: 0,
        perfectWaves: 0,
        achievementsUnlocked: [],
      };
    } catch (error) {
      console.error('Error loading statistics:', error);
      return {
        totalEnemiesDefeated: 0,
        totalAbilitiesUsed: 0,
        totalFaithGained: 0,
        totalWavesCompleted: 0,
        highestLevelReached: 1,
        totalPlayTime: 0,
        shadowsDefeated: 0,
        peopleLiberated: 0,
        bossesDefeated: 0,
        perfectWaves: 0,
        achievementsUnlocked: [],
      };
    }
  },

  async saveStatistics(stats: GameStatistics): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.STATISTICS, JSON.stringify(stats));
    } catch (error) {
      console.error('Error saving statistics:', error);
    }
  },

  async updateStatistics(updates: Partial<GameStatistics>): Promise<void> {
    try {
      const current = await this.getStatistics();
      const updated = { ...current, ...updates };
      await this.saveStatistics(updated);
    } catch (error) {
      console.error('Error updating statistics:', error);
    }
  },
};
