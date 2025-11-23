import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MainMenuScreen from "@/screens/MainMenuScreen";
import GameScreen from "@/screens/GameScreen";
import SettingsScreen from "@/screens/SettingsScreen";
import LevelCompleteScreen from "@/screens/LevelCompleteScreen";
import GameOverScreen from "@/screens/GameOverScreen";
import { useTheme } from "@/hooks/useTheme";
import { getCommonScreenOptions } from "@/navigation/screenOptions";

export type MainStackParamList = {
  MainMenu: undefined;
  Game: undefined;
  Settings: undefined;
  LevelComplete: { faithEarned: number; newDisciples: string[] };
  GameOver: { level: number; totalFaith: number };
};

const Stack = createNativeStackNavigator<MainStackParamList>();

export default function MainStackNavigator() {
  const { theme, isDark } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        ...getCommonScreenOptions({ theme, isDark }),
      }}
    >
      <Stack.Screen
        name="MainMenu"
        component={MainMenuScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Game"
        component={GameScreen}
        options={{ headerShown: false }}
      />
      <Stack.Group screenOptions={{ presentation: "modal" }}>
        <Stack.Screen
          name="Settings"
          component={SettingsScreen}
          options={{ headerTitle: "Settings" }}
        />
        <Stack.Screen
          name="LevelComplete"
          component={LevelCompleteScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="GameOver"
          component={GameOverScreen}
          options={{ headerShown: false }}
        />
      </Stack.Group>
    </Stack.Navigator>
  );
}
