export interface Disciple {
  name: string;
  effect: string;
  unlockLevel: number;
  desc: string;
}

export interface Ability {
  id: string;
  name: string;
  minTier: number;
  maxTier: number;
  baseCooldown: number;
  baseDamage: number;
  aoeRadius: number;
  description: string;
  unlockLevel: number;
  global: boolean;
}

export interface Region {
  name: string;
  levels: [number, number];
  description: string;
  enemyBias: {
    shadowChance: number;
    tierBoost: number;
    spawnRateMultiplier: number;
  };
  unlockMessage: string;
}

export const DISCIPLES: Disciple[] = [
  { name: "Peter", effect: "shield", unlockLevel: 1, desc: "Adds a small safety buffer on hits" },
  { name: "John", effect: "cooldown", unlockLevel: 2, desc: "Reduces miracle cooldowns" },
  { name: "James", effect: "faith", unlockLevel: 3, desc: "Increases Faith gained" },
  { name: "Andrew", effect: "range", unlockLevel: 4, desc: "Extends miracle range" },
  { name: "Philip", effect: "spawnSlow", unlockLevel: 5, desc: "Slows darkness approach" },
  { name: "Bartholomew", effect: "lightPulse", unlockLevel: 6, desc: "Light pulses help minor darkness" },
  { name: "Matthew", effect: "efficiency", unlockLevel: 7, desc: "Miracles shine more intensely" },
  { name: "Thomas", effect: "safetyRegen", unlockLevel: 8, desc: "Slow safety recovery" },
  { name: "James (Alphaeus)", effect: "multiTarget", unlockLevel: 9, desc: "Miracles reach extra targets" },
  { name: "Thaddaeus", effect: "faithBurst", unlockLevel: 10, desc: "Extra Faith on clear waves" },
  { name: "Simon", effect: "threatSense", unlockLevel: 11, desc: "High-tier darkness slower" },
  { name: "Judas", effect: "abundance", unlockLevel: 12, desc: "Higher Faith gains" }
];

export const ABILITIES: Ability[] = [
  {
    id: "wordOfPeace",
    name: "Word of Peace",
    minTier: 1,
    maxTier: 1,
    baseCooldown: 2.2,
    baseDamage: 60,
    aoeRadius: 70,
    description: "Calm light that clears minor oppression",
    unlockLevel: 1,
    global: false,
  },
  {
    id: "breakChains",
    name: "Break the Chains",
    minTier: 1,
    maxTier: 2,
    baseCooldown: 4.0,
    baseDamage: 120,
    aoeRadius: 90,
    description: "Stronger light that breaks binding darkness",
    unlockLevel: 1,
    global: false,
  },
  {
    id: "lightOfTruth",
    name: "Light of Truth",
    minTier: 1,
    maxTier: 3,
    baseCooldown: 7.0,
    baseDamage: 180,
    aoeRadius: 140,
    description: "Radiant wave that drives back deep shadows",
    unlockLevel: 2,
    global: false,
  },
  {
    id: "peaceBeStill",
    name: "Peace Be Still",
    minTier: 1,
    maxTier: 5,
    baseCooldown: 10.0,
    baseDamage: 130,
    aoeRadius: 9999,
    description: "A great stillness washing over all darkness",
    unlockLevel: 3,
    global: true,
  },
  {
    id: "divineLight",
    name: "Divine Light",
    minTier: 1,
    maxTier: 5,
    baseCooldown: 18.0,
    baseDamage: 260,
    aoeRadius: 9999,
    description: "Overwhelming radiance scattering all shadows",
    unlockLevel: 6,
    global: true,
  },
];

export const REGIONS: Region[] = [
  {
    name: "Galilee",
    levels: [1, 4],
    description: "The ministry begins by the Sea of Galilee, where people gather seeking hope and healing.",
    enemyBias: {
      shadowChance: 0.3,
      tierBoost: 0,
      spawnRateMultiplier: 1.0,
    },
    unlockMessage: "You arrive at the shores of Galilee. The crowds are gathering.",
  },
  {
    name: "Judea",
    levels: [5, 8],
    description: "The journey moves to Judea, where deeper opposition and stronger darkness await.",
    enemyBias: {
      shadowChance: 0.5,
      tierBoost: 0.5,
      spawnRateMultiplier: 1.15,
    },
    unlockMessage: "Entering Judea. The darkness grows more intense here.",
  },
  {
    name: "Samaria",
    levels: [9, 12],
    description: "In Samaria, the battle intensifies as the most powerful forces of darkness converge.",
    enemyBias: {
      shadowChance: 0.65,
      tierBoost: 1.0,
      spawnRateMultiplier: 1.3,
    },
    unlockMessage: "Samaria lies ahead. The greatest challenges await.",
  },
  {
    name: "Jerusalem",
    levels: [13, 999],
    description: "The final journey to Jerusalem, where the Light faces its ultimate test.",
    enemyBias: {
      shadowChance: 0.75,
      tierBoost: 1.5,
      spawnRateMultiplier: 1.5,
    },
    unlockMessage: "Jerusalem. The culmination of the journey begins.",
  },
];

export function getRegionForLevel(level: number): Region {
  return REGIONS.find(r => level >= r.levels[0] && level <= r.levels[1]) || REGIONS[REGIONS.length - 1];
}

export function getRegionNameForLevel(level: number): string {
  return getRegionForLevel(level).name;
}

export function getStoryForLevel(level: number): string {
  const stories: Record<number, string> = {
    1: "Galilee – People begin to gather, burdened and weary. The Light stands ready.",
    2: "Galilee – More come from nearby villages, bringing those who are troubled in spirit.",
    3: "Galilee – Stories of healing spread, and those in deeper shadows draw near.",
    4: "Galilee – Opposition grows, but so does the hope among the crowds.",
    5: "Judea – Torment presses in, yet authority flows from every word of peace.",
    6: "Judea – Even where darkness felt strongest, people begin to walk free.",
    7: "Judea – Whispers of the Light travel ahead of the crowds.",
    8: "Judea – Many arrive with heavy burdens, and hidden chains begin to break.",
    9: "Samaria – Legion-like darkness gathers at the edges of sight.",
    10: "Samaria – The night seems deep, yet cannot endure the True Light.",
    11: "Samaria – Ancient strongholds of shadow tremble before the advancing Light.",
    12: "Samaria – The final battles in this region bring unprecedented liberation.",
  };
  
  const region = getRegionForLevel(level);
  return stories[level] || `${region.name} – The struggle is intense, but every liberation reveals a greater brightness.`;
}
