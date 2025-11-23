import React, { useEffect } from 'react';
import { View, StyleSheet, Text, Pressable, Image } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { MainStackParamList } from '@/navigation/MainStackNavigator';
import { ThemedView } from '@/components/ThemedView';
import { ThemedText } from '@/components/ThemedText';
import { PrimaryButton } from '@/components/PrimaryButton';
import { DiscipleChip } from '@/components/DiscipleChip';
import { useGame } from '@/contexts/GameContext';
import { DISCIPLES } from '@/utils/gameData';
import { Colors, Spacing, Typography, BorderRadius } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

type MainMenuScreenProp = NativeStackNavigationProp<MainStackParamList, 'MainMenu'>;

interface MainMenuScreenProps {
  navigation: MainMenuScreenProp;
}

export default function MainMenuScreen({ navigation }: MainMenuScreenProps) {
  const { gameState, loaded } = useGame();
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();

  const hasSavedProgress = gameState.level > 1 || gameState.totalFaith > 0;
  const unlockedDisciplesNames = DISCIPLES.filter((d) => d.unlockLevel <= gameState.level).map((d) => d.name);
  const displayedDisciples = unlockedDisciplesNames.slice(0, 3);
  const moreCount = unlockedDisciplesNames.length - 3;

  if (!loaded) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ThemedText>Loading...</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={[styles.container, { paddingTop: insets.top + Spacing.xl, paddingBottom: insets.bottom + Spacing.xl }]}>
      <Pressable
        style={[styles.settingsButton, { top: insets.top + Spacing.md }]}
        onPress={() => navigation.navigate('Settings')}
      >
        <Feather name="settings" size={24} color={theme.text} />
      </Pressable>

      <View style={styles.content}>
        <View style={styles.header}>
          <Image
            source={require('@/assets/images/icon.png')}
            style={styles.icon}
          />
          <Text style={[styles.title, { color: theme.divineLight }]}>THE POWER{'\n'}OF LIGHT</Text>
        </View>

        <View style={styles.stats}>
          <View style={[styles.statCard, { backgroundColor: theme.backgroundDefault, borderColor: theme.borderPrimary }]}>
            <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Current Level</Text>
            <Text style={[styles.statValue, { color: theme.faith }]}>{gameState.level}</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: theme.backgroundDefault, borderColor: theme.borderPrimary }]}>
            <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Total Faith</Text>
            <Text style={[styles.statValue, { color: theme.divineLight }]}>{gameState.totalFaith}</Text>
          </View>
        </View>

        {unlockedDisciplesNames.length > 0 && (
          <View style={styles.disciplesSection}>
            <Text style={[styles.disciplesTitle, { color: theme.textSecondary }]}>Disciples Unlocked</Text>
            <View style={styles.disciplesList}>
              {displayedDisciples.map((name) => (
                <DiscipleChip key={name} name={name} />
              ))}
              {moreCount > 0 && (
                <DiscipleChip name={`+${moreCount} more`} />
              )}
            </View>
          </View>
        )}

        <View style={styles.buttons}>
          <PrimaryButton
            title="Start New Game"
            onPress={() => navigation.navigate('Game')}
          />
          {hasSavedProgress && (
            <PrimaryButton
              title="Continue"
              onPress={() => navigation.navigate('Game')}
              style={{ marginTop: Spacing.md }}
            />
          )}
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    flex: 1,
  },
  settingsButton: {
    position: 'absolute',
    right: Spacing.lg,
    zIndex: 10,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: Spacing['4xl'],
  },
  icon: {
    width: 80,
    height: 80,
    marginBottom: Spacing.lg,
  },
  title: {
    ...Typography.h1,
    fontSize: 28,
    textAlign: 'center',
    letterSpacing: 2,
  },
  stats: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing['3xl'],
  },
  statCard: {
    flex: 1,
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    alignItems: 'center',
  },
  statLabel: {
    ...Typography.small,
    marginBottom: Spacing.xs,
  },
  statValue: {
    ...Typography.h2,
    fontWeight: '700',
  },
  disciplesSection: {
    marginBottom: Spacing['3xl'],
  },
  disciplesTitle: {
    ...Typography.small,
    marginBottom: Spacing.sm,
    textAlign: 'center',
  },
  disciplesList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
    justifyContent: 'center',
  },
  buttons: {
    marginTop: Spacing['2xl'],
  },
});
