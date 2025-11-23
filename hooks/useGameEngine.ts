import { useState, useEffect, useRef, useCallback } from 'react';
import * as Haptics from 'expo-haptics';
import { DISCIPLES, ABILITIES, Ability, getRegionForLevel } from '@/utils/gameData';
import { soundManager } from '@/utils/soundManager';

export interface Entity {
  id: string;
  kind: 'person' | 'shadow';
  tier: number;
  x: number;
  y: number;
  radius: number;
  maxDarkness: number;
  darkness: number;
  speed: number;
  hostile: boolean;
  flashTime: number;
  boss: boolean;
  liberated: boolean;
}

interface GameEngineState {
  level: number;
  faith: number;
  safety: number;
  entities: Entity[];
  jesusFlash: number;
  disciplesUnlocked: string[];
  waveActive: boolean;
  abilityLastUsed: Record<string, number>;
}

export function useGameEngine(
  initialLevel: number,
  initialDisciplesUnlocked: string[],
  hapticsEnabled: boolean,
  onLevelComplete: (faithEarned: number, newDisciples: string[]) => void,
  onGameOver: (level: number, totalFaith: number) => void
) {
  const [state, setState] = useState<GameEngineState>({
    level: initialLevel,
    faith: 0,
    safety: 100,
    entities: [],
    jesusFlash: 0,
    disciplesUnlocked: initialDisciplesUnlocked,
    waveActive: false,
    abilityLastUsed: {},
  });

  const [spawnedCount, setSpawnedCount] = useState(0);
  const [toSpawn, setToSpawn] = useState(0);
  const [bossSpawned, setBossSpawned] = useState(false);
  const spawnTimerRef = useRef(0);
  const lastTimeRef = useRef<number>(Date.now());
  const entityIdCounter = useRef(0);
  const gameLoopRef = useRef<number | null>(null);

  const getDisciplesModifiers = useCallback(() => {
    const mods = {
      cooldown: 1,
      faithGain: 1,
      range: 1,
      spawnSpeed: 1,
      safetyOnHit: 1,
      safetyRegen: 0,
      multiTargetChance: 0,
      highTierSlow: 1,
      faithWaveBonus: 0,
      damageBoost: 1,
    };

    DISCIPLES.forEach((d) => {
      if (state.disciplesUnlocked.includes(d.name)) {
        switch (d.effect) {
          case 'cooldown': mods.cooldown *= 0.93; break;
          case 'faith': mods.faithGain *= 1.15; break;
          case 'range': mods.range *= 1.15; break;
          case 'spawnSlow': mods.spawnSpeed *= 1.05; break;
          case 'shield': mods.safetyOnHit *= 0.9; break;
          case 'safetyRegen': mods.safetyRegen += 0.5; break;
          case 'multiTarget': mods.multiTargetChance += 0.12; break;
          case 'threatSense': mods.highTierSlow *= 0.92; break;
          case 'faithBurst': mods.faithWaveBonus += 5; break;
          case 'efficiency': mods.damageBoost *= 1.15; break;
          case 'abundance': mods.faithGain *= 1.25; break;
        }
      }
    });

    return mods;
  }, [state.disciplesUnlocked]);

  const createEntity = useCallback((kind: 'person' | 'shadow', tier: number, isBoss: boolean = false): Entity => {
    const laneCount = 5;
    const lane = Math.floor(Math.random() * laneCount);
    const laneY = 0.25 + lane * (0.45 / (laneCount - 1));

    const mods = getDisciplesModifiers();
    const baseSpeed = 30 + tier * 5;
    const highTierSlow = tier >= 3 ? mods.highTierSlow : 1;

    let maxDarkness = 60 + tier * 70;
    let radius = 16 + tier * 4;
    let speed = (baseSpeed / mods.spawnSpeed) * highTierSlow;

    if (isBoss) {
      maxDarkness *= 2.4;
      radius += 10;
      speed *= 0.5;
    }

    return {
      id: `entity-${entityIdCounter.current++}`,
      kind,
      tier,
      x: -0.1,
      y: laneY,
      radius,
      maxDarkness,
      darkness: maxDarkness,
      speed,
      hostile: true,
      flashTime: 0,
      boss: isBoss,
      liberated: false,
    };
  }, [getDisciplesModifiers]);

  const liberateEntity = useCallback((entity: Entity, boosted: boolean) => {
    const mods = getDisciplesModifiers();
    let faithGain = Math.round((3 + entity.tier * 2) * mods.faithGain);
    if (entity.boss) faithGain *= 3;
    if (boosted) faithGain = Math.round(faithGain * 1.3);
    
    soundManager.play('enemy_defeat');
    if (faithGain > 10) {
      soundManager.play('faith_gain');
    }

    setState((prev) => {
      let newSafety = prev.safety;
      if (entity.boss) {
        newSafety = Math.min(100, newSafety + 5);
      }

      return {
        ...prev,
        faith: prev.faith + faithGain,
        safety: newSafety,
        entities: prev.entities.map((e) =>
          e.id === entity.id
            ? { ...e, hostile: false, liberated: true, speed: 15, flashTime: 0.25 }
            : e
        ),
      };
    });
  }, [getDisciplesModifiers]);

  const entityReachedJesus = useCallback((entity: Entity) => {
    if (!entity.hostile) return;

    const mods = getDisciplesModifiers();
    let impact = 12 * entity.tier * mods.safetyOnHit;
    if (entity.boss) impact *= 2.5;

    setState((prev) => ({
      ...prev,
      safety: Math.max(0, prev.safety - impact),
    }));

    if (hapticsEnabled) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    }
  }, [getDisciplesModifiers, hapticsEnabled]);

  const update = useCallback((delta: number) => {
    setState((prev) => {
      if (!prev.waveActive) {
        return {
          ...prev,
          jesusFlash: Math.max(0, prev.jesusFlash - delta),
          entities: prev.entities.map((e) => ({
            ...e,
            flashTime: Math.max(0, e.flashTime - delta),
          })),
        };
      }

      let newEntities = [...prev.entities];
      const mods = getDisciplesModifiers();

      newEntities = newEntities.map((e) => {
        const newE = { ...e };
        newE.flashTime = Math.max(0, newE.flashTime - delta);

        if (newE.liberated) {
          newE.x -= newE.speed * delta * 0.01;
          if (newE.x < -0.2) {
            return { ...newE, remove: true };
          }
        } else if (newE.hostile) {
          newE.x += newE.speed * delta * 0.01;
          if (newE.x >= 0.85) {
            entityReachedJesus(newE);
            return { ...newE, remove: true };
          }
        }

        return newE;
      });

      newEntities = newEntities.filter((e) => !(e as any).remove);

      const jesusFlash = Math.max(0, prev.jesusFlash - delta);

      return {
        ...prev,
        entities: newEntities,
        jesusFlash,
      };
    });
  }, [getDisciplesModifiers, entityReachedJesus]);

  const gameLoop = useCallback(() => {
    const now = Date.now();
    const delta = (now - lastTimeRef.current) / 1000;
    lastTimeRef.current = now;

    update(delta);

    if (state.waveActive) {
      spawnTimerRef.current += delta;
      const region = getRegionForLevel(state.level);
      const baseInterval = Math.max(0.6, 2.0 - Math.min(1.2, state.level * 0.08));
      const spawnInterval = baseInterval / region.enemyBias.spawnRateMultiplier;

      if (spawnedCount < toSpawn && spawnTimerRef.current >= spawnInterval) {
        spawnTimerRef.current = 0;
        const newCount = spawnedCount + 1;
        setSpawnedCount(newCount);

        const region = getRegionForLevel(state.level);
        const tierRoll = Math.random() + state.level * 0.03 + region.enemyBias.tierBoost;
        let tier = 1;
        if (tierRoll > 2.2) tier = 4;
        else if (tierRoll > 1.8) tier = 3;
        else if (tierRoll > 1.1) tier = 2;
        if (state.level >= 7 && Math.random() > 0.75) tier = Math.min(5, tier + 1);

        const kind = tier >= 2 && Math.random() < region.enemyBias.shadowChance ? 'shadow' : 'person';
        const entity = createEntity(kind, tier);
        soundManager.play('enemy_spawn');

        setState((prev) => ({
          ...prev,
          entities: [...prev.entities, entity],
        }));
      }

      const bossShouldSpawn =
        (state.level % 3 === 0 || state.level >= 7) &&
        spawnedCount >= toSpawn &&
        !bossSpawned;

      if (bossShouldSpawn) {
        setBossSpawned(true);
        const bossTier = state.level < 7 ? 4 : 5;
        const boss = createEntity('shadow', bossTier, true);
        soundManager.play('enemy_spawn');

        setState((prev) => ({
          ...prev,
          entities: [...prev.entities, boss],
        }));
      }

      const hostileLeft = state.entities.some((e) => e.hostile);
      if (!hostileLeft && spawnedCount >= toSpawn) {
        completeWave();
      }

      if (state.safety <= 0) {
        setState((prev) => ({ ...prev, waveActive: false }));
        soundManager.play('game_over');
        onGameOver(state.level, state.faith);
      }
    }

    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }, [state, spawnedCount, toSpawn, bossSpawned, update, createEntity]);

  const completeWave = useCallback(() => {
    const mods = getDisciplesModifiers();
    const faithBonus = Math.round(5 + state.level * 2 + mods.faithWaveBonus);
    const newSafety = Math.min(100, state.safety + mods.safetyRegen);
    const newLevel = state.level + 1;

    const newDisciplesUnlocked = [...state.disciplesUnlocked];
    DISCIPLES.forEach((d) => {
      if (d.unlockLevel <= newLevel && !newDisciplesUnlocked.includes(d.name)) {
        newDisciplesUnlocked.push(d.name);
      }
    });

    const newDisciples = newDisciplesUnlocked.filter((d) => !state.disciplesUnlocked.includes(d));

    setState((prev) => ({
      ...prev,
      level: newLevel,
      faith: prev.faith + faithBonus,
      safety: newSafety,
      entities: [],
      waveActive: false,
      disciplesUnlocked: newDisciplesUnlocked,
    }));

    setSpawnedCount(0);
    setBossSpawned(false);

    if (hapticsEnabled) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    
    soundManager.play('wave_complete');
    if (newDisciples.length > 0) {
      setTimeout(() => soundManager.play('disciple_unlock'), 300);
    }

    onLevelComplete(faithBonus, newDisciples);
  }, [state, getDisciplesModifiers, hapticsEnabled, onLevelComplete]);

  const startWave = useCallback(() => {
    const baseSpawn = 7 + state.level * 2;
    setToSpawn(baseSpawn);
    setSpawnedCount(0);
    setBossSpawned(false);
    spawnTimerRef.current = 0;

    setState((prev) => ({
      ...prev,
      entities: [],
      waveActive: true,
    }));
  }, [state.level]);

  const triggerAbility = useCallback((abilityId: string) => {
    const ability = ABILITIES.find((a) => a.id === abilityId);
    if (!ability || !state.waveActive) return;
    if (state.level < ability.unlockLevel) return;

    const mods = getDisciplesModifiers();
    const cd = ability.baseCooldown * mods.cooldown;
    const now = Date.now() / 1000;
    const lastUsed = state.abilityLastUsed[abilityId] || -Infinity;

    if (now - lastUsed < cd) return;

    const damage = ability.baseDamage * mods.damageBoost;

    setState((prev) => ({
      ...prev,
      jesusFlash: 0.22,
      abilityLastUsed: { ...prev.abilityLastUsed, [abilityId]: now },
    }));

    if (hapticsEnabled) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    
    soundManager.play('ability_cast');

    if (ability.global) {
      setState((prev) => {
        const newEntities = prev.entities.map((e) => {
          if (!e.hostile) return e;
          if (e.tier < ability.minTier || e.tier > ability.maxTier) return e;

          const newDarkness = e.darkness - damage;
          if (newDarkness <= 0) {
            setTimeout(() => liberateEntity(e, abilityId === 'divineLight'), 0);
            return { ...e, flashTime: 0.2, darkness: newDarkness };
          }

          return { ...e, flashTime: 0.2, darkness: newDarkness };
        });

        let newSafety = prev.safety;
        if (abilityId === 'divineLight') {
          newSafety = Math.min(100, newSafety + 8);
        }

        return { ...prev, entities: newEntities, safety: newSafety };
      });
    } else {
      setState((prev) => {
        const validTargets = prev.entities.filter(
          (e) => e.hostile && e.tier >= ability.minTier && e.tier <= ability.maxTier
        );

        if (validTargets.length === 0) return prev;

        const bestTarget = validTargets.reduce((closest, e) => {
          const dist = Math.abs(0.88 - e.x);
          const closestDist = Math.abs(0.88 - closest.x);
          return dist < closestDist ? e : closest;
        });

        const radius = ability.aoeRadius * mods.range * 0.001;
        const affected = prev.entities.filter((e) => {
          if (!e.hostile) return false;
          if (e.tier < ability.minTier || e.tier > ability.maxTier) return false;

          const dx = e.x - bestTarget.x;
          const dy = e.y - bestTarget.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          return dist <= radius;
        });

        const newEntities = prev.entities.map((e) => {
          if (!affected.includes(e)) return e;

          const newDarkness = e.darkness - damage;
          if (newDarkness <= 0) {
            setTimeout(() => liberateEntity(e, false), 0);
            return { ...e, flashTime: 0.15, darkness: newDarkness };
          }

          return { ...e, flashTime: 0.15, darkness: newDarkness };
        });

        return { ...prev, entities: newEntities };
      });
    }
  }, [state, getDisciplesModifiers, hapticsEnabled, liberateEntity]);

  useEffect(() => {
    gameLoopRef.current = requestAnimationFrame(gameLoop);
    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [gameLoop]);

  return {
    state,
    startWave,
    triggerAbility,
    resetGame: () => {
      setState({
        level: 1,
        faith: 0,
        safety: 100,
        entities: [],
        jesusFlash: 0,
        disciplesUnlocked: [],
        waveActive: false,
        abilityLastUsed: {},
      });
      setSpawnedCount(0);
      setToSpawn(0);
      setBossSpawned(false);
    },
  };
}
