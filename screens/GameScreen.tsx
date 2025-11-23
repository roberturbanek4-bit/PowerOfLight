import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, Text, Pressable, Dimensions, ScrollView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { MainStackParamList } from '@/navigation/MainStackNavigator';
import { ThemedView } from '@/components/ThemedView';
import { StatDisplay } from '@/components/StatDisplay';
import { AbilityButton } from '@/components/AbilityButton';
import { GameCanvas } from '@/components/GameCanvas';
import { PrimaryButton } from '@/components/PrimaryButton';
import { TutorialOverlay } from '@/components/TutorialOverlay';
import { useGame } from '@/contexts/GameContext';
import { useGameEngine } from '@/hooks/useGameEngine';
import { ABILITIES, getRegionForLevel, getStoryForLevel, DISCIPLES } from '@/utils/gameData';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

type GameScreenProp = NativeStackNavigationProp<MainStackParamList, 'Game'>;

interface GameScreenProps {
  navigation: GameScreenProp;
}

export default function GameScreen({ navigation }: GameScreenProps) {
  const { gameState, settings, updateGameState, updateSettings, loaded } = useGame();
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  const [showStory, setShowStory] = useState(true);
  const [showTutorial, setShowTutorial] = useState(false);
  const [abilityCooldowns, setAbilityCooldowns] = useState<Record<string, number>>({});

  const unlockedDisciplesNames = DISCIPLES.filter((d) => d.unlockLevel <= gameState.level).map((d) => d.name);

  useEffect(() => {
    if (loaded && !settings.tutorialCompleted) {
      setShowTutorial(true);
    }
  }, [loaded, settings.tutorialCompleted]);

  const handleTutorialComplete = async () => {
    setShowTutorial(false);
    await updateSettings({ tutorialCompleted: true });
  };

  const handleLevelComplete = useCallback(async (faithEarned: number, newDisciples: string[]) => {
    await updateGameState({
      level: engineState.level,
      totalFaith: gameState.totalFaith + engineState.faith,
      disciplesUnlocked: unlockedDisciplesNames,
    });

    navigation.navigate('LevelComplete', {
      faithEarned,
      newDisciples,
    });
  }, [gameState.totalFaith, navigation, updateGameState, unlockedDisciplesNames]);

  const handleGameOver = useCallback(async (level: number, totalFaith: number) => {
    await updateGameState({
      level: 1,
      totalFaith: gameState.totalFaith + totalFaith,
      disciplesUnlocked: [],
    });

    navigation.navigate('GameOver', {
      level,
      totalFaith: gameState.totalFaith + totalFaith,
    });
  }, [gameState.totalFaith, navigation, updateGameState]);

  const { state: engineState, startWave, triggerAbility } = useGameEngine(
    gameState.level,
    unlockedDisciplesNames,
    settings.hapticsEnabled,
    handleLevelComplete,
    handleGameOver
  );

  const canvasWidth = Dimensions.get('window').width - Spacing.lg * 2;
  const canvasHeight = canvasWidth * 0.5625;

  const region = getRegionForLevel(engineState.level);
  const regionName = region.name;
  const storyText = getStoryForLevel(engineState.level);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now() / 1000;
      const newCooldowns: Record<string, number> = {};

      ABILITIES.forEach((ability) => {
        const lastUsed = engineState.abilityLastUsed[ability.id] || -Infinity;
        const elapsed = now - lastUsed;
        const remaining = Math.max(0, ability.baseCooldown - elapsed);
        newCooldowns[ability.id] = remaining;
      });

      setAbilityCooldowns(newCooldowns);
    }, 100);

    return () => clearInterval(interval);
  }, [engineState.abilityLastUsed]);

  return (
    <ThemedView style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + Spacing.md }]}>
        <Pressable onPress={() => navigation.goBack()} style={styles.headerButton}>
          <Feather name="arrow-left" size={24} color={theme.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Level {engineState.level}</Text>
        <Pressable onPress={() => navigation.navigate('Settings')} style={styles.headerButton}>
          <Feather name="settings" size={24} color={theme.text} />
        </Pressable>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <View style={[styles.statsBar, { paddingHorizontal: Spacing.lg }]}>
          <StatDisplay icon="star" value={engineState.faith} color={theme.faith} />
          <StatDisplay icon="shield" value={`${engineState.safety.toFixed(0)}%`} color={theme.safety} />
          <StatDisplay icon="map-pin" value={regionName} />
        </View>

        <View style={[styles.canvasContainer, { paddingHorizontal: Spacing.lg }]}>
          <GameCanvas
            entities={engineState.entities}
            jesusFlash={engineState.jesusFlash}
            width={canvasWidth}
            height={canvasHeight}
          />
        </View>

        <View style={[styles.controlPanel, { backgroundColor: theme.backgroundDefault, borderColor: theme.borderPrimary }]}>
          {!engineState.waveActive && (
            <View style={styles.fabContainer}>
              <Pressable
                style={({ pressed }) => [
                  styles.fab,
                  pressed && styles.fabPressed,
                ]}
                onPress={startWave}
              >
                <Feather name="zap" size={28} color="#fff" />
              </Pressable>
            </View>
          )}

          <Text style={[styles.panelTitle, { color: theme.textSecondary }]}>
            {engineState.waveActive ? 'Wave in Progress' : 'Ready for Next Wave'}
          </Text>

          <View style={styles.abilitiesGrid}>
            {ABILITIES.map((ability, index) => {
              const isUnlocked = engineState.level >= ability.unlockLevel;
              const cooldown = abilityCooldowns[ability.id] || 0;
              const isReady = cooldown === 0 && engineState.waveActive;
              const tierRange = ability.global ? 'Global' : `Tier ${ability.minTier}-${ability.maxTier}`;
              const isLastButton = index === ABILITIES.length - 1;

              return (
                <AbilityButton
                  key={ability.id}
                  title={ability.name}
                  tierRange={isUnlocked ? tierRange : `Lv ${ability.unlockLevel}`}
                  cooldown={isReady ? null : cooldown}
                  onPress={() => triggerAbility(ability.id)}
                  disabled={!isUnlocked || !isReady}
                  style={isLastButton ? styles.fullWidthButton : styles.halfWidthButton}
                />
              );
            })}
          </View>

          {settings.storyEnabled && showStory && !engineState.waveActive && (
            <View style={[styles.storyBox, { backgroundColor: theme.backgroundSecondary, borderColor: theme.borderSecondary }]}>
              <Pressable
                style={styles.storyClose}
                onPress={() => setShowStory(false)}
              >
                <Feather name="x" size={16} color={theme.textSecondary} />
              </Pressable>
              <Text style={[styles.storyText, { color: theme.text }]}>{storyText}</Text>
            </View>
          )}

          {!showStory && !engineState.waveActive && (
            <Pressable onPress={() => setShowStory(true)} style={styles.showStoryButton}>
              <Text style={[styles.showStoryText, { color: theme.textSecondary }]}>Show Story</Text>
            </Pressable>
          )}
        </View>
      </ScrollView>

      <TutorialOverlay
        visible={showTutorial}
        onComplete={handleTutorialComplete}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  headerButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    ...Typography.h3,
    fontSize: 16,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Spacing['3xl'],
  },
  statsBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
  },
  canvasContainer: {
    marginBottom: Spacing.lg,
  },
  controlPanel: {
    marginHorizontal: Spacing.lg,
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
  },
  fabContainer: {
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  fab: {
    width: Spacing.fabSize,
    height: Spacing.fabSize,
    borderRadius: Spacing.fabSize / 2,
    backgroundColor: '#ffa94d',
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.fab,
  },
  fabPressed: {
    transform: [{ scale: 0.95 }],
  },
  panelTitle: {
    ...Typography.small,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  abilitiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  halfWidthButton: {
    width: '48%',
  },
  fullWidthButton: {
    width: '100%',
  },
  storyBox: {
    marginTop: Spacing.md,
    padding: Spacing.md,
    borderRadius: BorderRadius.xs,
    borderWidth: 1,
    minHeight: 60,
  },
  storyClose: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  storyText: {
    ...Typography.small,
    lineHeight: 18,
    opacity: 0.9,
    paddingRight: Spacing['2xl'],
  },
  showStoryButton: {
    marginTop: Spacing.md,
    alignItems: 'center',
  },
  showStoryText: {
    ...Typography.tiny,
  },
});
