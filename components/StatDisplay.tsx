import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius, Typography } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

interface StatDisplayProps {
  icon: keyof typeof Feather.glyphMap;
  value: string | number;
  color?: string;
}

export function StatDisplay({ icon, value, color }: StatDisplayProps) {
  const { theme } = useTheme();
  const iconColor = color || theme.text;

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundDefault }]}>
      <Feather name={icon} size={16} color={iconColor} style={styles.icon} />
      <Text style={[styles.value, { color: theme.text }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: BorderRadius.xs,
  },
  icon: {
    marginRight: 6,
  },
  value: {
    ...Typography.body,
    fontWeight: '600',
  },
});
