import React, { useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';
import { MainStackParamList } from '@/navigation/MainStackNavigator';
import { ThemedView } from '@/components/ThemedView';
import { PrimaryButton } from '@/components/PrimaryButton';
import { DISCIPLES } from '@/utils/gameData';
import { Colors, Spacing, Typography, BorderRadius } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';
import { soundManager } from '@/utils/soundManager';

type LevelCompleteScreenProp = NativeStackNavigationProp<MainStackParamList, 'LevelComplete'>;
type LevelCompleteRouteProp = RouteProp<MainStackParamList, 'LevelComplete'>;

interface LevelCompleteScreenProps {
  navigation: LevelCompleteScreenProp;
  route: LevelCompleteRouteProp;
}

export default function LevelCompleteScreen({ navigation, route }: LevelCompleteScreenProps) {
  const { faithEarned, newDisciples } = route.params;
  const { theme } = useTheme();
  
  useEffect(() => {
    soundManager.play('level_complete');
  }, []);

  const handleContinue = () => {
    navigation.goBack();
  };

  return (
    <ThemedView style={styles.container}>
      <View style={styles.overlay} />
      
      <View style={[styles.card, { backgroundColor: theme.backgroundDefault, borderColor: theme.borderPrimary }]}>
        <View style={styles.iconContainer}>
          <Feather name="sun" size={48} color={theme.divineLight} />
        </View>

        <Text style={[styles.title, { color: theme.success }]}>Victory!</Text>

        <View style={styles.content}>
          <View style={styles.statRow}>
            <Feather name="star" size={20} color={theme.faith} />
            <Text style={[styles.statText, { color: theme.text }]}>+{faithEarned} Faith Earned</Text>
          </View>

          {newDisciples.length > 0 && (
            <View style={styles.disciplesSection}>
              <Text style={[styles.disciplesTitle, { color: theme.divineLight }]}>New Disciples Unlocked!</Text>
              {newDisciples.map((name) => {
                const disciple = DISCIPLES.find((d) => d.name === name);
                return (
                  <View key={name} style={[styles.discipleCard, { backgroundColor: theme.backgroundSecondary, borderColor: theme.borderSecondary }]}>
                    <Text style={[styles.discipleName, { color: theme.text }]}>{name}</Text>
                    <Text style={[styles.discipleDesc, { color: theme.textSecondary }]}>{disciple?.desc}</Text>
                  </View>
                );
              })}
            </View>
          )}
        </View>

        <PrimaryButton
          title="Continue"
          onPress={handleContinue}
        />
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
    fontSize: 32,
    marginBottom: Spacing['2xl'],
  },
  content: {
    width: '100%',
    marginBottom: Spacing['2xl'],
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  statText: {
    ...Typography.h3,
  },
  disciplesSection: {
    marginTop: Spacing.lg,
  },
  disciplesTitle: {
    ...Typography.h3,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  discipleCard: {
    borderRadius: BorderRadius.xs,
    borderWidth: 1,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  discipleName: {
    ...Typography.body,
    fontWeight: '600',
    marginBottom: Spacing.xs,
  },
  discipleDesc: {
    ...Typography.small,
  },
});
