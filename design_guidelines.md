# Design Guidelines: The Power of Light

## Authentication & User Profile
**No authentication required** - This is a single-player, local-first game.

**Profile/Settings Screen Required:**
- Display name field (default: "Disciple")
- Avatar selection: Generate 3 preset avatars with a biblical/spiritual aesthetic (simple geometric halos, dove symbols, light rays)
- Preferences:
  - Story text toggle (on by default)
  - Sound effects toggle
  - Haptic feedback toggle
  - Theme: Dark (only option, matches game atmosphere)

## Navigation Architecture

**Stack-Only Navigation** - Linear game flow with modal overlays.

**Screen Hierarchy:**
1. **Main Menu** (initial screen)
2. **Game Screen** (pushed when game starts)
3. **Settings** (modal overlay)
4. **Level Complete** (modal overlay)
5. **Game Over** (modal overlay)

## Screen Specifications

### Main Menu Screen
- **Purpose:** Entry point, level selection, and access to settings
- **Header:** Transparent, custom header with title "THE POWER OF LIGHT" centered, settings icon (Feather: settings) in top-right
- **Layout:** 
  - Root view: Non-scrollable, full-screen
  - Centered content container
  - Top inset: insets.top + Spacing.xl
  - Bottom inset: insets.bottom + Spacing.xl
- **Components:**
  - Large centered title with subtle glow effect
  - "Start Game" primary button (full-width, elevated)
  - Current stats display: Level, Total Faith Accumulated
  - "Continue" button (if saved progress exists)
  - Disciples unlocked indicator (compact chip list, max 3 visible with "+X more")

### Game Screen
- **Purpose:** Core gameplay - defend against darkness waves
- **Header:** Custom transparent header
  - Left: Pause icon (Feather: pause-circle)
  - Center: Current level number
  - Right: Settings icon
- **Layout:**
  - Root view: Non-scrollable
  - Split layout: Canvas area (top 60%), Control panel (bottom 40%)
  - No bottom tab bar
  - Top inset: headerHeight + Spacing.md
  - Bottom inset: insets.bottom + Spacing.lg
- **Components:**
  - **Stats Bar** (fixed at top of canvas area):
    - Faith counter (Feather: star icon)
    - Crowd Safety percentage (Feather: shield icon)
    - Region name (Feather: map-pin icon)
    - Horizontal layout, equal spacing
  - **Game Canvas:** Canvas-based rendering of Jesus character, enemies, and miracle effects
  - **Control Panel:** Bottom sheet style container with dark background
    - 5 ability buttons in 2-column grid (last button spans full width)
    - Each button shows: ability name, tier range, cooldown timer when active
    - Floating "Start Wave" button positioned above control panel (center)
  - **Story Text Box:** Collapsible container below abilities (when story toggle enabled)
    - Dark background with subtle border
    - Min height: 60px, auto-expand for longer text
    - Close icon in top-right corner

### Settings Modal
- **Purpose:** Game preferences and profile management
- **Header:** Standard navigation header, title "Settings", close button (Feather: x)
- **Layout:**
  - Root view: Scrollable form
  - Top inset: Spacing.xl
  - Bottom inset: insets.bottom + Spacing.xl
- **Components:**
  - Avatar selection carousel (3 options)
  - Display name text input
  - Toggle switches: Story Text, Sound Effects, Haptics
  - "Reset Progress" button (destructive style, with confirmation alert)
  - App version footer

### Level Complete Modal
- **Purpose:** Celebrate wave victory, show rewards
- **Appearance:** Semi-transparent overlay with centered card
- **Components:**
  - "Victory" header with radiant icon (Feather: sun)
  - Faith earned display
  - New disciples unlocked (if any) with brief descriptions
  - "Continue" primary button
  - Background dimmed with slight blur

### Game Over Modal
- **Purpose:** Show defeat state, restart option
- **Appearance:** Semi-transparent overlay with centered card
- **Components:**
  - "Darkness Prevailed" header
  - Final stats: Level reached, Faith accumulated
  - "Try Again" primary button
  - "Main Menu" secondary button

## Visual Design System

### Color Palette
- **Background:**
  - Primary: `#05060a` (deep dark blue-black)
  - Secondary: `#0c0f18` (slightly lighter for panels)
  - Tertiary: `#090b12` (for nested containers)
- **Borders & Dividers:**
  - Primary: `#2c3347`
  - Secondary: `#23293c`
  - Accent: `#39415a`
- **Text:**
  - Primary: `#f5f5f5` (off-white)
  - Secondary: `#b8bcc8` (muted for less important text)
- **Accent Colors:**
  - Divine Light (gold): `#f4d47d`
  - Faith (warm glow): `#ffa94d`
  - Safety (shield blue): `#4dabf7`
  - Danger (red): `#ff6b6b`
  - Success (green): `#51cf66`

### Typography
- **Headings:**
  - Font: System bold
  - Title (H1): 24px, uppercase, letter-spacing 0.05em
  - Subtitle (H2): 18px, letter-spacing 0.03em
  - Section (H3): 14px, semi-bold
- **Body:**
  - Regular: 14px, line-height 1.4
  - Small: 12px, line-height 1.35
  - Tiny: 11px (for hints and metadata)

### Components

**Primary Button (Miracle/Action):**
- Background: `#1f2935` with subtle gradient
- Height: 48px
- Border radius: 8px
- Border: 1px solid `#3c4560`
- Text: 14px, semi-bold, uppercase, letter-spacing 0.05em
- Pressed state: Scale 0.98, background lighten to `#2a3544`
- Disabled: Opacity 0.4, no press feedback
- Shadow: None (flat design for buttons in panel)

**Floating Action Button (Start Wave):**
- Size: 56px diameter circular
- Background: Radial gradient from `#ffa94d` to `#fd7e14`
- Icon: Feather: play or zap
- Shadow: EXACT specs
  - shadowOffset: {width: 0, height: 2}
  - shadowOpacity: 0.10
  - shadowRadius: 2
- Pressed state: Scale 0.95

**Ability Button (in Control Panel):**
- Height: 44px
- Two-column grid, 8px gap
- Background: `#151a26`
- Border: 1px solid `#3c4560`
- Border radius: 6px
- On cooldown: Overlay with semi-transparent fill showing remaining time
- Ready state: Subtle pulsing glow effect (optional)
- Pressed: Background `#1b2233`

**Stat Display:**
- Icon + value horizontal layout
- Icon size: 16px
- Value: 14px semi-bold
- Container: Subtle background `#0c0f18`, padding 6px 10px, border-radius 6px

**Disciple Chip:**
- Pill-shaped: border-radius 999px
- Background: `#111521`
- Border: 1px solid `#39415a`
- Text: 11px, padding 3px 8px
- Display disciple name only, tap for tooltip with effect description

**Story Text Box:**
- Background: `#090b12`
- Border: 1px solid `#23293c`
- Border radius: 6px
- Padding: 8px 10px
- Text: 12px, line-height 1.35, opacity 0.9
- Collapsible with smooth height animation

**Toggle Switch:**
- iOS-style switch component
- Active color: `#4dabf7` (safety blue)
- Track color: `#2c3347`

### Game Canvas Specifications
- **Background:** Radial gradient from `#20283b` at 30%/20% to `#05060a` at 60%
- **Border radius:** 10px
- **Border:** 1px solid `#2c3347`
- **Shadow:** 0 0 20px rgba(0,0,0,0.6)
- **Jesus Character:** White/gold glowing figure at fixed position (right side, 60% down)
- **Darkness Entities:** Dark smoky forms, tier 1-5 increasing in size/opacity
- **Miracle Effects:** Radial light bursts with particle systems, colored based on ability
- **Safe Area:** 20px margin from all canvas edges for entity spawning

### Interaction Design

**Ability Activation:**
- Tap ability button when available
- Jesus character flashes gold for 220ms
- Miracle effect radiates from Jesus position
- Haptic feedback: medium impact
- Enemies caught in radius take damage with visual knockback

**Wave Start:**
- Tap floating "Start Wave" button
- Button disappears during wave
- Story text displays if toggle enabled
- New enemies begin spawning from left edge

**Pause Functionality:**
- Tap pause icon in header
- Game freezes, overlay appears with "Resume" and "Quit" options
- Background dimmed, no blur

### Accessibility Requirements

- **Minimum Touch Targets:** 44x44pt for all interactive elements
- **Color Independence:** Never rely solely on color for game state
  - Cooldown timers show numeric countdown
  - Crowd safety shows percentage number alongside color
  - Darkness tier indicated by size AND opacity
- **Haptic Feedback:** 
  - Medium impact for ability activation
  - Light impact for button presses
  - Heavy impact for enemy reaching Jesus or wave complete
- **Reduced Motion:** Respect system settings
  - Disable particle effects
  - Use simple fade transitions instead of animated miracle effects
  - Maintain core gameplay visibility
- **Font Scaling:** Support Dynamic Type for all text except canvas rendering
- **VoiceOver:** Label all buttons with descriptive text including current state (e.g., "Word of Peace, 2.3 seconds until ready")

### Assets Required

**Generated Assets (Critical):**
1. **Profile Avatars (3 variations):**
   - Simple geometric light symbols (halo ring, dove silhouette, radiant cross)
   - Monochromatic gold/white on dark circular background
   - 256x256px minimum resolution
2. **Jesus Character Sprite:**
   - Simplified glowing white/gold figure
   - Standing pose with arms slightly extended
   - 80x120px sprite

**System Icons (Feather):**
- Navigation: settings, x, pause-circle, play
- Stats: star (faith), shield (safety), map-pin (region)
- Abilities: Use ability-specific icons (zap, shield, sun, etc.)
- General: chevron-right, chevron-down, check, alert-circle