export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  requirement: number;
  category: 'combat' | 'progression' | 'skill' | 'faith';
}

export interface GameStatistics {
  totalEnemiesDefeated: number;
  totalAbilitiesUsed: number;
  totalFaithGained: number;
  totalWavesCompleted: number;
  highestLevelReached: number;
  totalPlayTime: number;
  shadowsDefeated: number;
  peopleLiberated: number;
  bossesDefeated: number;
  perfectWaves: number;
  achievementsUnlocked: string[];
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_victory',
    name: 'First Steps',
    description: 'Complete your first wave',
    icon: 'award',
    requirement: 1,
    category: 'progression',
  },
  {
    id: 'liberator',
    name: 'Liberator',
    description: 'Defeat 100 darkness entities',
    icon: 'shield',
    requirement: 100,
    category: 'combat',
  },
  {
    id: 'mighty_liberator',
    name: 'Mighty Liberator',
    description: 'Defeat 500 darkness entities',
    icon: 'shield',
    requirement: 500,
    category: 'combat',
  },
  {
    id: 'champion_of_light',
    name: 'Champion of Light',
    description: 'Defeat 1000 darkness entities',
    icon: 'star',
    requirement: 1000,
    category: 'combat',
  },
  {
    id: 'miracle_worker',
    name: 'Miracle Worker',
    description: 'Use 100 miracle abilities',
    icon: 'zap',
    requirement: 100,
    category: 'skill',
  },
  {
    id: 'master_of_miracles',
    name: 'Master of Miracles',
    description: 'Use 500 miracle abilities',
    icon: 'zap',
    requirement: 500,
    category: 'skill',
  },
  {
    id: 'faithful_servant',
    name: 'Faithful Servant',
    description: 'Accumulate 1000 total Faith',
    icon: 'star',
    requirement: 1000,
    category: 'faith',
  },
  {
    id: 'beacon_of_hope',
    name: 'Beacon of Hope',
    description: 'Accumulate 5000 total Faith',
    icon: 'star',
    requirement: 5000,
    category: 'faith',
  },
  {
    id: 'galilee_conqueror',
    name: 'Light of Galilee',
    description: 'Reach level 5',
    icon: 'map-pin',
    requirement: 5,
    category: 'progression',
  },
  {
    id: 'judea_champion',
    name: 'Champion of Judea',
    description: 'Reach level 9',
    icon: 'map-pin',
    requirement: 9,
    category: 'progression',
  },
  {
    id: 'samaria_warrior',
    name: 'Warrior of Samaria',
    description: 'Reach level 13',
    icon: 'map-pin',
    requirement: 13,
    category: 'progression',
  },
  {
    id: 'shadow_slayer',
    name: 'Shadow Slayer',
    description: 'Defeat 100 shadow entities',
    icon: 'moon',
    requirement: 100,
    category: 'combat',
  },
  {
    id: 'boss_hunter',
    name: 'Boss Hunter',
    description: 'Defeat 10 boss entities',
    icon: 'crosshair',
    requirement: 10,
    category: 'combat',
  },
  {
    id: 'perfectionist',
    name: 'Perfectionist',
    description: 'Complete 10 waves without losing any safety',
    icon: 'check-circle',
    requirement: 10,
    category: 'skill',
  },
  {
    id: 'dedicated',
    name: 'Dedicated Disciple',
    description: 'Play for 1 hour total',
    icon: 'clock',
    requirement: 3600,
    category: 'progression',
  },
];

export function checkAchievements(stats: GameStatistics): string[] {
  const newlyUnlocked: string[] = [];

  ACHIEVEMENTS.forEach(achievement => {
    if (stats.achievementsUnlocked.includes(achievement.id)) {
      return;
    }

    let currentValue = 0;
    
    switch (achievement.id) {
      case 'first_victory':
        currentValue = stats.totalWavesCompleted;
        break;
      case 'liberator':
      case 'mighty_liberator':
      case 'champion_of_light':
        currentValue = stats.totalEnemiesDefeated;
        break;
      case 'miracle_worker':
      case 'master_of_miracles':
        currentValue = stats.totalAbilitiesUsed;
        break;
      case 'faithful_servant':
      case 'beacon_of_hope':
        currentValue = stats.totalFaithGained;
        break;
      case 'galilee_conqueror':
      case 'judea_champion':
      case 'samaria_warrior':
        currentValue = stats.highestLevelReached;
        break;
      case 'shadow_slayer':
        currentValue = stats.shadowsDefeated;
        break;
      case 'boss_hunter':
        currentValue = stats.bossesDefeated;
        break;
      case 'perfectionist':
        currentValue = stats.perfectWaves;
        break;
      case 'dedicated':
        currentValue = stats.totalPlayTime;
        break;
    }

    if (currentValue >= achievement.requirement) {
      newlyUnlocked.push(achievement.id);
    }
  });

  return newlyUnlocked;
}

export function getAchievementProgress(achievementId: string, stats: GameStatistics): number {
  const achievement = ACHIEVEMENTS.find(a => a.id === achievementId);
  if (!achievement) return 0;

  let currentValue = 0;
  
  switch (achievementId) {
    case 'first_victory':
      currentValue = stats.totalWavesCompleted;
      break;
    case 'liberator':
    case 'mighty_liberator':
    case 'champion_of_light':
      currentValue = stats.totalEnemiesDefeated;
      break;
    case 'miracle_worker':
    case 'master_of_miracles':
      currentValue = stats.totalAbilitiesUsed;
      break;
    case 'faithful_servant':
    case 'beacon_of_hope':
      currentValue = stats.totalFaithGained;
      break;
    case 'galilee_conqueror':
    case 'judea_champion':
    case 'samaria_warrior':
      currentValue = stats.highestLevelReached;
      break;
    case 'shadow_slayer':
      currentValue = stats.shadowsDefeated;
      break;
    case 'boss_hunter':
      currentValue = stats.bossesDefeated;
      break;
    case 'perfectionist':
      currentValue = stats.perfectWaves;
      break;
    case 'dedicated':
      currentValue = stats.totalPlayTime;
      break;
  }

  return Math.min(100, (currentValue / achievement.requirement) * 100);
}
