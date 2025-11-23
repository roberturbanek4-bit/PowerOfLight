import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Colors, BorderRadius, Typography } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

interface DiscipleChipProps {
  name: string;
}

export function DiscipleChip({ name }: DiscipleChipProps) {
  const { theme } = useTheme();

  return (
    <View style={[styles.chip, { backgroundColor: theme.backgroundTertiary, borderColor: theme.borderAccent }]}>
      <Text style={[styles.text, { color: theme.text }]}>{name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  text: {
    ...Typography.tiny,
  },
});
