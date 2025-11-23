# The Power of Light

## Overview

The Power of Light is a single-player, local-first mobile game built with React Native and Expo. Players defend crowds from waves of darkness by casting biblical miracles, earning faith points, and unlocking disciples that enhance their abilities. The game features a progressive journey through biblical regions (Galilee, Judea, Samaria, Jerusalem) with increasing difficulty and strategic depth.

**Core Gameplay**: Tower defense-style mechanic where the player (representing Light/Jesus) uses miracle abilities to destroy darkness entities before they overwhelm the crowd, maintaining a safety meter to prevent wave failure.

**Technology Stack**: React Native 0.81, Expo SDK 54, React Navigation 7, TypeScript, React Native Reanimated, AsyncStorage for persistence.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Navigation Pattern**: Stack-based navigation with modal overlays
- **Primary Stack**: MainMenu → Game → Settings/LevelComplete/GameOver (modals)
- **Library**: React Navigation Native Stack Navigator
- **Rationale**: Linear game flow fits stack pattern; modals for transient states (settings, results) prevent navigation stack pollution

**State Management**: Context API with local state hooks
- **Global State**: GameContext provides game state, settings, and profile across screens
- **Local State**: useGameEngine hook manages real-time game simulation (entities, physics, wave logic)
- **Rationale**: Context API sufficient for simple game state; avoids Redux complexity. Game engine isolated in custom hook for performance and testability.

**UI Component Strategy**: Theme-aware presentational components
- **Design System**: Centralized theme constants (colors, spacing, typography, shadows)
- **Dynamic Theming**: useTheme hook provides theme values (always dark mode per design)
- **Custom Components**: AbilityButton, StatDisplay, GameCanvas, PrimaryButton, DiscipleChip
- **Rationale**: Consistent visual language enforced through theme system; separation of presentation and logic

**Rendering Architecture**: Canvas-based game visualization
- **Library**: react-native-svg for 2D game rendering
- **GameCanvas Component**: Renders entities, backgrounds, effects using SVG primitives
- **Animation**: React Native Reanimated for smooth UI transitions and effects
- **Rationale**: SVG provides cross-platform 2D graphics; Reanimated runs on UI thread for 60fps performance

### Core Game Systems

**Game Engine (useGameEngine hook)**
- **Entity System**: Manages people, shadows, bosses with properties (position, tier, darkness level, speed)
- **Wave Mechanics**: Spawns entities based on level difficulty, controls wave progression
- **Ability System**: Handles cooldowns, targeting, damage calculations, area-of-effect
- **Progression Logic**: Faith accumulation, disciple unlocks, regional transitions
- **Rationale**: Centralized engine in hook allows game logic to run independently of React render cycle; easier to test and maintain

**Physics Simulation**: Frame-based entity movement
- **Update Loop**: Uses setInterval for consistent tick rate (~16ms for 60fps target)
- **Movement**: Linear interpolation for entity positions, collision detection for abilities
- **Rationale**: Simple physics sufficient for tower defense mechanics; avoids physics engine overhead

**Progression System**
- **Levels**: 12+ levels across 4 biblical regions (Galilee, Judea, Samaria, Jerusalem)
- **Regional System**: Each region has unique enemy tier spawn biases and spawn rate multipliers
  - Galilee (Levels 1-3): 70% tier 1, 20% tier 2, 10% tier 3, spawn rate 1.0x
  - Judea (Levels 4-6): 30% tier 2, 40% tier 3, 20% tier 4, spawn rate 1.2x
  - Samaria (Levels 7-9): 20% tier 3, 30% tier 4, 35% tier 5, spawn rate 1.4x
  - Jerusalem (Levels 10+): Boss-heavy with multi-tier spawns, rate 1.6x
- **Disciples**: 12 disciples unlock at specific levels, each providing passive bonuses
- **Abilities**: 4+ miracle types with tier-based targeting (low, mid, high, boss)
- **Faith Currency**: Earned by liberating people, used for progression tracking
- **Tutorial System**: 4-step walkthrough shown to first-time players, persisted completion state
- **Rationale**: RPG-style progression creates long-term engagement; biblical theme provides narrative structure

### Data Persistence

**Storage Solution**: AsyncStorage (React Native's key-value storage)
- **Persisted Data**: Game state (level, faith, disciples), user settings, profile (name, avatar)
- **Storage Keys**: Namespaced with `@power_of_light:` prefix
- **Access Pattern**: Async operations wrapped in try-catch with error logging
- **Rationale**: AsyncStorage is cross-platform, simple API, sufficient for small data volumes. No need for database complexity.

**Data Models**:
```typescript
GameState: { level, totalFaith, disciplesUnlocked[] }
Settings: { storyEnabled, soundEnabled, hapticsEnabled, tutorialCompleted }
Profile: { displayName, avatar }
GameStatistics: { 
  totalEnemiesDefeated, totalAbilitiesUsed, totalFaithEarned,
  totalWavesCompleted, totalLevelsCompleted, highestLevelReached
}
Achievement: {
  id, name, description, requirement, progress, unlocked
}
```

**State Initialization**: GameContext loads persisted data on mount, provides update methods to screens
- **Problem**: Need to restore game state between sessions
- **Solution**: Load from AsyncStorage on app start, save on state changes
- **Alternative Considered**: Real-time syncing on every change (rejected: unnecessary I/O overhead)

### Audio System

**Sound Manager**: Singleton service for audio playback
- **Library**: expo-audio with createAudioPlayer API for web compatibility
- **Sound Types**: ability_cast, enemy_spawn, enemy_defeat, wave_complete, level_complete, game_over, disciple_unlock, faith_gain
- **Implementation**: Lazy loading, cached players, enabled/disabled toggle with settings persistence
- **Settings Integration**: Sound enabled state loaded on app startup from AsyncStorage, respects user preference
- **Rationale**: Centralized audio management prevents memory leaks from multiple player instances; preloading improves responsiveness

### Tutorial System

**First-Time User Experience**: 4-step interactive tutorial overlay
- **Trigger**: Shown automatically on first game start when settings.tutorialCompleted is false
- **Content**: 
  - Step 1: Introduction to playing as Jesus defending people from darkness
  - Step 2: Using miracle abilities with cooldown timers
  - Step 3: Protecting the crowd and maintaining safety
  - Step 4: Earning faith and unlocking disciples
- **UI Design**: Modal overlay with progress dots, themed icons (sun, zap, shield, star), skip option after step 1
- **Persistence**: Completion state saved to AsyncStorage, tutorial never shown again after completion
- **Implementation**: TutorialOverlay component with local state management, integrates with GameContext
- **Rationale**: Ensures new players understand core mechanics; one-time experience reduces friction for returning players

### Achievement System (Scaffolded)

**Statistics Tracking**: Framework for tracking player milestones
- **Storage Layer**: GameStatistics interface with fields for defeats, abilities used, faith earned, waves/levels completed
- **Achievement Framework**: Achievement data structure with id, requirement, progress tracking, unlock state
- **Status**: Scaffolding complete (storage utilities, data models, helper functions), game event integration pending
- **Future Work**: Connect achievement checks to game engine events (enemy defeats, ability casts, wave completions)
- **Rationale**: Provides foundation for future engagement systems; deferred full integration to prioritize core gameplay features

### Error Handling

**Error Boundary**: Class component wrapping entire app
- **Fallback UI**: Shows error details in dev mode, restart option in production
- **Recovery**: Attempts app reload via expo's reloadAppAsync
- **Rationale**: Prevents white screen crashes; provides debugging info in development

**Graceful Degradation**:
- AsyncStorage failures log errors but don't crash app
- Missing sound files log warnings but game continues
- Platform-specific features (haptics, keyboard handling) wrapped in platform checks

## External Dependencies

### Expo SDK Modules
- **expo**: Core SDK (~54.0.23)
- **expo-audio**: Sound effect playback
- **expo-haptics**: Tactile feedback for game events
- **expo-splash-screen**: Custom loading screen
- **expo-status-bar**: Status bar styling (always light mode)
- **expo-constants**: Environment variable access
- **expo-linking**: Deep linking support (for future updates)

### React Navigation
- **@react-navigation/native**: Navigation framework
- **@react-navigation/native-stack**: Native stack navigator
- **@react-navigation/elements**: Header utilities (useHeaderHeight)
- **@react-navigation/bottom-tabs**: Dependency (unused currently, may support future features)

### UI & Animation Libraries
- **react-native-reanimated**: High-performance animations (UI thread execution)
- **react-native-gesture-handler**: Touch gesture system
- **react-native-svg**: 2D graphics rendering for game canvas
- **react-native-safe-area-context**: Safe area insets for notched devices
- **react-native-screens**: Native screen optimization
- **react-native-keyboard-controller**: Keyboard awareness (for text inputs in settings)

### Storage & Utilities
- **@react-native-async-storage/async-storage**: Local key-value persistence
- **@expo/vector-icons**: Icon library (Feather icons used throughout)

### Development Tools
- **TypeScript**: Type safety and developer experience
- **ESLint**: Code quality (expo config + prettier)
- **Prettier**: Code formatting
- **babel-plugin-module-resolver**: Path aliasing (@/ for root imports)

### Platform Considerations
- **Web Fallbacks**: KeyboardAwareScrollView falls back to ScreenScrollView on web
- **Replit Integration**: Custom dev script sets EXPO_PACKAGER_PROXY_URL for Replit environment
- **New Architecture**: Enabled in app.json (React 19 + new renderer)

### Asset Requirements
**Sound Files** (MP3 format, 44.1kHz):
- Placeholder files in `/assets/sounds/` need replacement with actual audio
- Each sound 0.2-3s duration depending on type

**Images**:
- App icon, splash screen, avatar presets (halo, dove, cross)
- All adaptive icons configured for Android