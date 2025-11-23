import { createAudioPlayer } from 'expo-audio';
import type { AudioPlayer, AudioSource } from 'expo-audio';

export type SoundType = 
  | 'ability_cast'
  | 'enemy_spawn'
  | 'enemy_defeat'
  | 'wave_complete'
  | 'level_complete'
  | 'game_over'
  | 'disciple_unlock'
  | 'faith_gain';

class SoundManager {
  private players: Map<SoundType, AudioPlayer> = new Map();
  private enabled: boolean = true;
  private initialized: boolean = false;

  async initialize() {
    if (this.initialized) return;
    
    try {
      await this.loadSounds();
      this.initialized = true;
    } catch (error) {
      console.error('Failed to initialize sound manager:', error);
    }
  }

  private async loadSounds() {
    const soundFiles: Record<SoundType, AudioSource> = {
      ability_cast: require('@/assets/sounds/ability.mp3'),
      enemy_spawn: require('@/assets/sounds/spawn.mp3'),
      enemy_defeat: require('@/assets/sounds/defeat.mp3'),
      wave_complete: require('@/assets/sounds/wave.mp3'),
      level_complete: require('@/assets/sounds/victory.mp3'),
      game_over: require('@/assets/sounds/gameover.mp3'),
      disciple_unlock: require('@/assets/sounds/disciple.mp3'),
      faith_gain: require('@/assets/sounds/faith.mp3'),
    };

    for (const [key, file] of Object.entries(soundFiles)) {
      try {
        const player = createAudioPlayer(file);
        this.players.set(key as SoundType, player);
      } catch (error) {
        console.warn(`Failed to load sound: ${key}`, error);
      }
    }
  }

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
  }

  async play(soundType: SoundType) {
    if (!this.enabled || !this.initialized) return;

    try {
      const player = this.players.get(soundType);
      if (player) {
        player.seekTo(0);
        player.play();
      }
    } catch (error) {
      console.warn(`Failed to play sound: ${soundType}`, error);
    }
  }

  cleanup() {
    for (const player of this.players.values()) {
      try {
        player.release();
      } catch (error) {
        console.warn('Error releasing player:', error);
      }
    }
    this.players.clear();
    this.initialized = false;
  }
}

export const soundManager = new SoundManager();
