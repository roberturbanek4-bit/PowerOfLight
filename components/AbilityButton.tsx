import React from 'react';
import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { Colors, Spacing, BorderRadius, Typography } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

interface AbilityButtonProps {
  title: string;
  tierRange: string;
  cooldown: number | null;
  onPress: () => void;
  disabled: boolean;
  style?: ViewStyle;
}

export function AbilityButton({ title, tierRange, cooldown, onPress, disabled, style }: AbilityButtonProps) {
  const { theme } = useTheme();

  const getDisplayText = () => {
    if (cooldown !== null && cooldown > 0) {
      return `${cooldown.toFixed(1)}s`;
    }
    return 'Ready';
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: theme.backgroundTertiary, borderColor: theme.borderAccent },
        pressed && !disabled && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      <View style={styles.content}>
        <Text style={[styles.title, { color: theme.text }]} numberOfLines={1}>
          {title}
        </Text>
        <Text style={[styles.info, { color: theme.textSecondary }]}>
          {cooldown !== null && cooldown > 0 ? getDisplayText() : tierRange}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: Spacing.abilityButtonHeight,
    borderRadius: BorderRadius.xs,
    borderWidth: 1,
    paddingHorizontal: Spacing.sm,
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.8,
  },
  disabled: {
    opacity: 0.4,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    ...Typography.small,
    fontWeight: '600',
    marginBottom: 2,
  },
  info: {
    ...Typography.tiny,
  },
});
