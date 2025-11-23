import React, { useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';
import { MainStackParamList } from '@/navigation/MainStackNavigator';
import { ThemedView } from '@/components/ThemedView';
import { PrimaryButton } from '@/components/PrimaryButton';
import { Colors, Spacing, Typography, BorderRadius } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';
import { soundManager } from '@/utils/soundManager';

type GameOverScreenProp = NativeStackNavigationProp<MainStackParamList, 'GameOver'>;
type GameOverRouteProp = RouteProp<MainStackParamList, 'GameOver'>;

interface GameOverScreenProps {
  navigation: GameOverScreenProp;
  route: GameOverRouteProp;
}

export default function GameOverScreen({ navigation, route }: GameOverScreenProps) {
  const { level, totalFaith } = route.params;
  const { theme } = useTheme();
  
  useEffect(() => {
    soundManager.play('game_over');
  }, []);

  const handleTryAgain = () => {
    navigation.navigate('Game');
  };

  const handleMainMenu = () => {
    navigation.navigate('MainMenu');
  };

  return (
    <ThemedView style={styles.container}>
      <View style={styles.overlay} />
      
      <View style={[styles.card, { backgroundColor: theme.backgroundDefault, borderColor: theme.borderPrimary }]}>
        <View style={styles.iconContainer}>
          <Feather name="alert-circle" size={48} color={theme.danger} />
        </View>

        <Text style={[styles.title, { color: theme.danger }]}>Darkness Prevailed</Text>

        <View style={styles.content}>
          <Text style={[styles.message, { color: theme.textSecondary }]}>
            The crowd was overwhelmed, but the Light remains. Every challenge strengthens faith.
          </Text>

          <View style={styles.stats}>
            <View style={styles.statItem}>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Level Reached</Text>
              <Text style={[styles.statValue, { color: theme.text }]}>{level}</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Total Faith</Text>
              <Text style={[styles.statValue, { color: theme.faith }]}>{totalFaith}</Text>
            </View>
          </View>
        </View>

        <View style={styles.buttons}>
          <PrimaryButton
            title="Try Again"
            onPress={handleTryAgain}
          />
          <PrimaryButton
            title="Main Menu"
            onPress={handleMainMenu}
            style={{ backgroundColor: theme.backgroundTertiary, opacity: 0.8 }}
          />
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.7)',
  },
  card: {
    width: '85%',
    maxWidth: 400,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    padding: Spacing['2xl'],
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: Spacing.lg,
  },
  title: {
    ...Typography.h1,
    fontSize: 28,
    marginBottom: Spacing.lg,
    textAlign: 'center',
  },
  content: {
    width: '100%',
    marginBottom: Spacing['2xl'],
  },
  message: {
    ...Typography.body,
    textAlign: 'center',
    marginBottom: Spacing['2xl'],
    lineHeight: 20,
  },
  stats: {
    flexDirection: 'row',
    gap: Spacing.lg,
  },
  statItem: {
    flex: 1,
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
  buttons: {
    width: '100%',
    gap: Spacing.md,
  },
});
