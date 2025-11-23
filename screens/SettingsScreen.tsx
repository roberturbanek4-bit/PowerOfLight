import React, { useState } from 'react';
import { View, StyleSheet, Text, Switch, TextInput, Image, Alert, Pressable } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MainStackParamList } from '@/navigation/MainStackNavigator';
import { ScreenScrollView } from '@/components/ScreenScrollView';
import { ThemedText } from '@/components/ThemedText';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useGame } from '@/contexts/GameContext';
import { Colors, Spacing, Typography, BorderRadius } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

type SettingsScreenProp = NativeStackNavigationProp<MainStackParamList, 'Settings'>;

interface SettingsScreenProps {
  navigation: SettingsScreenProp;
}

export default function SettingsScreen({ navigation }: SettingsScreenProps) {
  const { settings, profile, updateSettings, updateProfile, resetProgress } = useGame();
  const { theme } = useTheme();
  const [localName, setLocalName] = useState(profile.displayName);

  const avatars: Array<{ key: 'halo' | 'dove' | 'cross'; source: any }> = [
    { key: 'halo', source: require('@/assets/images/avatar-halo.png') },
    { key: 'dove', source: require('@/assets/images/avatar-dove.png') },
    { key: 'cross', source: require('@/assets/images/avatar-cross.png') },
  ];

  const handleResetProgress = () => {
    Alert.alert(
      'Reset Progress',
      'Are you sure you want to reset all progress? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            await resetProgress();
            navigation.goBack();
          },
        },
      ]
    );
  };

  const handleSaveName = async () => {
    if (localName.trim()) {
      await updateProfile({ displayName: localName.trim() });
    }
  };

  return (
    <ScreenScrollView>
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Profile</Text>
        
        <Text style={[styles.label, { color: theme.textSecondary }]}>Avatar</Text>
        <View style={styles.avatarRow}>
          {avatars.map((avatar) => (
            <Pressable
              key={avatar.key}
              style={[
                styles.avatarOption,
                { borderColor: theme.borderAccent },
                profile.avatar === avatar.key && { borderColor: theme.faith, borderWidth: 3 },
              ]}
              onPress={() => updateProfile({ avatar: avatar.key })}
            >
              <Image source={avatar.source} style={styles.avatarImage} />
            </Pressable>
          ))}
        </View>

        <Text style={[styles.label, { color: theme.textSecondary }]}>Display Name</Text>
        <TextInput
          style={[styles.input, { backgroundColor: theme.backgroundTertiary, borderColor: theme.borderAccent, color: theme.text }]}
          value={localName}
          onChangeText={setLocalName}
          onBlur={handleSaveName}
          placeholder="Enter your name"
          placeholderTextColor={theme.textSecondary}
          maxLength={20}
        />
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Game Settings</Text>
        
        <View style={styles.settingRow}>
          <Text style={[styles.settingLabel, { color: theme.text }]}>Story Text</Text>
          <Switch
            value={settings.storyEnabled}
            onValueChange={(value) => updateSettings({ storyEnabled: value })}
            trackColor={{ false: theme.borderAccent, true: theme.safety }}
            thumbColor="#fff"
          />
        </View>

        <View style={styles.settingRow}>
          <Text style={[styles.settingLabel, { color: theme.text }]}>Sound Effects</Text>
          <Switch
            value={settings.soundEnabled}
            onValueChange={(value) => updateSettings({ soundEnabled: value })}
            trackColor={{ false: theme.borderAccent, true: theme.safety }}
            thumbColor="#fff"
          />
        </View>

        <View style={styles.settingRow}>
          <Text style={[styles.settingLabel, { color: theme.text }]}>Haptic Feedback</Text>
          <Switch
            value={settings.hapticsEnabled}
            onValueChange={(value) => updateSettings({ hapticsEnabled: value })}
            trackColor={{ false: theme.borderAccent, true: theme.safety }}
            thumbColor="#fff"
          />
        </View>
      </View>

      <View style={styles.section}>
        <PrimaryButton
          title="Reset Progress"
          onPress={handleResetProgress}
          style={{ backgroundColor: theme.danger }}
        />
      </View>

      <View style={styles.footer}>
        <Text style={[styles.footerText, { color: theme.textSecondary }]}>The Power of Light v1.0.0</Text>
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: Spacing['3xl'],
  },
  sectionTitle: {
    ...Typography.h3,
    marginBottom: Spacing.lg,
  },
  label: {
    ...Typography.small,
    marginBottom: Spacing.sm,
  },
  avatarRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  avatarOption: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.full,
    borderWidth: 2,
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  input: {
    height: Spacing.inputHeight,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    paddingHorizontal: Spacing.lg,
    ...Typography.body,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.md,
  },
  settingLabel: {
    ...Typography.body,
  },
  footer: {
    alignItems: 'center',
    marginTop: Spacing['2xl'],
  },
  footerText: {
    ...Typography.tiny,
  },
});
