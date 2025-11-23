import React, { useState } from 'react';
import { View, StyleSheet, Text, Modal, Pressable } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';
import { PrimaryButton } from './PrimaryButton';

interface TutorialStep {
  title: string;
  description: string;
  icon: keyof typeof Feather.glyphMap;
}

const TUTORIAL_STEPS: TutorialStep[] = [
  {
    title: 'Welcome to The Power of Light',
    description: 'As Jesus, you are the Light defending people from darkness. Each level brings waves of shadows seeking to overwhelm the crowds.',
    icon: 'sun',
  },
  {
    title: 'Using Miracles',
    description: 'Tap ability buttons to cast miracles. Each miracle targets specific tiers of darkness. Watch the cooldown timers!',
    icon: 'zap',
  },
  {
    title: 'Protect the Crowd',
    description: 'Keep the Safety bar above zero. When darkness reaches you, safety drops. If it reaches zero, the wave is lost.',
    icon: 'shield',
  },
  {
    title: 'Earn Faith',
    description: 'Each liberated person grants Faith points. Accumulate Faith to progress and unlock disciples who enhance your abilities.',
    icon: 'star',
  },
  {
    title: 'Regional Journey',
    description: 'Progress through biblical regions: Galilee, Judea, Samaria, and Jerusalem. Each region brings stronger darkness.',
    icon: 'map-pin',
  },
];

interface TutorialOverlayProps {
  visible: boolean;
  onComplete: () => void;
}

export function TutorialOverlay({ visible, onComplete }: TutorialOverlayProps) {
  const { theme } = useTheme();
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < TUTORIAL_STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  const step = TUTORIAL_STEPS[currentStep];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
    >
      <View style={styles.container}>
        <View style={styles.overlay} />
        
        <View style={[styles.card, { backgroundColor: theme.backgroundDefault, borderColor: theme.borderPrimary }]}>
          <View style={[styles.iconContainer, { backgroundColor: theme.backgroundSecondary }]}>
            <Feather name={step.icon} size={40} color={theme.divineLight} />
          </View>

          <Text style={[styles.title, { color: theme.text }]}>{step.title}</Text>
          <Text style={[styles.description, { color: theme.textSecondary }]}>{step.description}</Text>

          <View style={styles.progress}>
            {TUTORIAL_STEPS.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.progressDot,
                  {
                    backgroundColor: index === currentStep ? theme.divineLight : theme.borderAccent,
                  },
                ]}
              />
            ))}
          </View>

          <View style={styles.buttons}>
            {currentStep > 0 && (
              <Pressable onPress={handleSkip} style={styles.skipButton}>
                <Text style={[styles.skipText, { color: theme.textSecondary }]}>Skip Tutorial</Text>
              </Pressable>
            )}
            <PrimaryButton
              title={currentStep === TUTORIAL_STEPS.length - 1 ? "Let's Begin!" : "Next"}
              onPress={handleNext}
            />
          </View>
        </View>
      </View>
    </Modal>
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
    backgroundColor: 'rgba(0,0,0,0.85)',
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
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  title: {
    ...Typography.h2,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  description: {
    ...Typography.body,
    textAlign: 'center',
    marginBottom: Spacing['2xl'],
    lineHeight: 24,
  },
  progress: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  buttons: {
    width: '100%',
    gap: Spacing.md,
  },
  skipButton: {
    padding: Spacing.sm,
    alignItems: 'center',
  },
  skipText: {
    ...Typography.small,
  },
});
