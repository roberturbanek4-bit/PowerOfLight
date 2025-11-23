import { Platform } from "react-native";

export const Colors = {
  light: {
    text: "#f5f5f5",
    textSecondary: "#b8bcc8",
    buttonText: "#f5f5f5",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: "#f4d47d",
    link: "#4dabf7",
    backgroundRoot: "#05060a",
    backgroundDefault: "#0c0f18",
    backgroundSecondary: "#090b12",
    backgroundTertiary: "#151a26",
    borderPrimary: "#2c3347",
    borderSecondary: "#23293c",
    borderAccent: "#39415a",
    divineLight: "#f4d47d",
    faith: "#ffa94d",
    safety: "#4dabf7",
    danger: "#ff6b6b",
    success: "#51cf66",
  },
  dark: {
    text: "#f5f5f5",
    textSecondary: "#b8bcc8",
    buttonText: "#f5f5f5",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: "#f4d47d",
    link: "#4dabf7",
    backgroundRoot: "#05060a",
    backgroundDefault: "#0c0f18",
    backgroundSecondary: "#090b12",
    backgroundTertiary: "#151a26",
    borderPrimary: "#2c3347",
    borderSecondary: "#23293c",
    borderAccent: "#39415a",
    divineLight: "#f4d47d",
    faith: "#ffa94d",
    safety: "#4dabf7",
    danger: "#ff6b6b",
    success: "#51cf66",
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
  "4xl": 40,
  "5xl": 48,
  inputHeight: 48,
  buttonHeight: 48,
  abilityButtonHeight: 44,
  fabSize: 56,
};

export const BorderRadius = {
  xs: 6,
  sm: 8,
  md: 10,
  lg: 12,
  xl: 16,
  "2xl": 20,
  "3xl": 24,
  full: 9999,
};

export const Typography = {
  h1: {
    fontSize: 24,
    fontWeight: "700" as const,
    textTransform: "uppercase" as const,
    letterSpacing: 1.2,
  },
  h2: {
    fontSize: 18,
    fontWeight: "600" as const,
    letterSpacing: 0.54,
  },
  h3: {
    fontSize: 14,
    fontWeight: "600" as const,
  },
  body: {
    fontSize: 14,
    fontWeight: "400" as const,
  },
  small: {
    fontSize: 12,
    fontWeight: "400" as const,
  },
  tiny: {
    fontSize: 11,
    fontWeight: "400" as const,
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

export const Shadows = {
  fab: {
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 4,
  },
  canvas: {
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    shadowColor: "#000000",
  },
};
