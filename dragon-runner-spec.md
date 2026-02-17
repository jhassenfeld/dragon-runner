# Dragon Runner — Technical Specification

## Overview

**Dragon Runner** is a side-scrolling coin-collection game for children ages 4–8. The player controls a dragon that automatically runs forward through levels, swiping (or using arrow keys) to move up and down to collect coins. Each level ends with a disaster obstacle that presents the player with a multiple-choice decision. The game is built as a web app optimized for iPad (touch) with keyboard support for desktop.

---

## Tech Stack

- **Framework:** React (single-page app)
- **Rendering:** HTML5 Canvas via a lightweight 2D game library (e.g., Phaser 3, or raw Canvas API)
- **Language:** TypeScript
- **Build Tool:** Vite
- **Audio:** Web Audio API or Howler.js for sound effects
- **Deployment target:** Web (Safari on iPad, Chrome/Firefox on desktop)
- **No backend required** — all game state is client-side

---

## Screen Flow

```
[Title Screen] → [Level Gameplay] → [Disaster Choice] → [Success → Interlude] or [Fail → Retry]
                                                              ↓
                                                     [Next Level Gameplay]
```

### 1. Title Screen
- Game logo / title "Dragon Runner"
- Large, friendly "PLAY" button (tap or click)
- Simple animated background (clouds drifting, dragon idle animation)
- Optional: sound on/off toggle

### 2. Level Gameplay Screen
- Side-scrolling level plays automatically
- HUD overlay showing: current level number, coin count for this level
- Dragon character on the left ~25% of the screen, world scrolls right-to-left
- Coins scattered in the scrolling area
- Level ends when the dragon reaches the disaster obstacle

### 3. Disaster Choice Screen
- The scrolling stops
- A disaster obstacle is visible on screen (e.g., a wall of fire, a rock avalanche, a river)
- Three large, clearly labeled buttons appear:
  - **"Go THROUGH it"**
  - **"Go OVER it"**
  - **"Go UNDER it"**
- Buttons should be large, colorful, and easy for small fingers to tap
- Text on buttons should be in a large, readable font (consider adding simple icons too)

### 4a. Success Outcome
- Dragon animates the correct action (flying over, tunneling under, or charging through)
- Celebratory particle effects (stars, sparkles)
- Short victory sound effect
- Transitions to the **Interlude Screen**

### 4b. Failure Outcome
- Dragon collides with the disaster
- Dragon plays a "knocked out" animation (falls over, dizzy stars above head)
- Screen dims slightly
- A large **"Try Again"** button appears after a 1-second delay
- Tapping "Try Again" restarts the **same level** from the beginning (not level 1)
- Coin count for the level resets

### 5. Interlude Screen (Between Levels)
- Dragon is displayed center-screen in a neutral/happy idle pose
- Text: "Tap your dragon!" or similar prompt
- When the player taps the dragon, it performs a **happy dance animation** (wiggle, jump, spin — something playful)
- Each tap triggers the dance again
- A **"Next Level"** button is visible (large, prominent) to proceed when ready
- Optional: display total coins collected so far

---

## Game Mechanics — Detailed

### Dragon Movement
- The dragon occupies a fixed horizontal position (~25% from the left edge of the screen)
- The dragon can move **vertically** in response to player input
- Movement is **smooth and continuous** (not snapping to lanes)
- Vertical bounds: the dragon cannot move off the top or bottom of the play area
- Movement speed should feel responsive but not twitchy — tuned for young children

### Input
| Platform | Action | Input |
|----------|--------|-------|
| iPad / Touch | Move dragon up | Swipe up / drag up anywhere on screen |
| iPad / Touch | Move dragon down | Swipe down / drag down anywhere on screen |
| Desktop | Move dragon up | Up arrow key (hold to keep moving) |
| Desktop | Move dragon down | Down arrow key (hold to keep moving) |
| Both | Select disaster option | Tap / click the button |
| Both | Tap dragon (interlude) | Tap / click the dragon sprite |

**Important:** Touch input should work as a **continuous drag** — the player holds and drags to move the dragon, not individual swipe gestures. This is more intuitive for young kids. Arrow keys should work on **hold** (not just tap).

### Coins
- Coins are scattered semi-randomly throughout each level in the vertical play area
- Coins should appear in clusters and patterns that feel rewarding to collect (arcs, lines, zigzags)
- When the dragon's hitbox overlaps a coin, the coin disappears with:
  - A short **"ding"** sound effect
  - A small collect animation (coin pops/sparkles)
- Coin count is displayed in the HUD
- Coins are cosmetic / score-based — they do not affect gameplay progression
- Coin placement is regenerated each time a level is played (including retries)

### Scrolling & Level Structure
- The world scrolls from right to left at a constant speed per level
- Each level has a fixed length (measured in scroll distance)
- The background is a parallax-scrolling environment (sky, ground, distant mountains/clouds)
- Ground and sky boundaries define the vertical play area
- The disaster obstacle appears at the **end** of each level's scroll distance

### Disaster Obstacles
- One disaster per level, always at the end
- The correct answer (through / over / under) is **randomly selected** each time the disaster is encountered (including on retries)
- Visual examples of disasters:
  - Wall of fire
  - Fallen rocks / boulder pile
  - River / water hazard
  - Thorny vine wall
  - Snowdrift / ice wall
- The disaster type can be random or follow a set order — it's cosmetic and doesn't affect the answer
- After the player selects an answer:
  - **Correct:** Play the appropriate animation (dragon flies over, digs under, or charges through), then transition to interlude
  - **Incorrect:** Dragon collides, knocked-out animation plays, "Try Again" appears

### Difficulty Progression
Difficulty increases gradually across levels:

| Parameter | Level 1 | Level 5 | Level 10+ |
|-----------|---------|---------|-----------|
| Scroll speed | Slow | Medium | Faster |
| Level length | Short | Medium | Longer |
| Coin density | High (easy to collect) | Medium | Slightly sparser |
| Coin patterns | Simple lines | Arcs, zigzags | More spread out |

- Difficulty should increase **gently** — this is for ages 4–8
- The disaster choice is always 1-in-3 regardless of level (no change in difficulty there)
- Consider capping difficulty so it never becomes frustrating

### Level Count
- The game should support **at least 20 levels**
- Levels can be procedurally generated using the parameters above (speed, length, coin patterns) so adding more is trivial
- After the final level, show a **"You Win!"** celebration screen, then loop back or let the player replay

---

## Visual Design

### Art Style
- **Bright, colorful, cartoonish** — appealing to ages 4–8
- Thick outlines on characters and objects
- Friendly, non-threatening dragon design (big eyes, round shapes, small wings)
- Think: mobile games for kids, not dark fantasy

### Dragon Character
- Idle animation: gentle bobbing/breathing
- Flying/running animation: wings flapping, legs moving
- Coin collect: brief happy expression
- Knocked out: falls over, dizzy stars circling head
- Happy dance (interlude): wiggles, jumps, spins — exaggerated and silly
- Going over: dragon flies upward over the obstacle
- Going under: dragon tucks and slides/digs under
- Going through: dragon charges forward with a burst of speed/energy

### Environments
- Colorful, varied backgrounds per level or every few levels
- Examples: grassy fields, snowy mountains, desert, forest, clouds/sky
- Parallax scrolling with 2–3 layers (background, midground, foreground ground)

### UI Elements
- All buttons: large (minimum 80x80px tap targets), rounded corners, high contrast
- Fonts: large, bold, sans-serif — easily readable for early readers
- Color palette: bright primaries and secondaries, avoid muted/dark tones
- HUD: minimal — just level number and coin count, top of screen, semi-transparent background

---

## Audio

| Event | Sound |
|-------|-------|
| Coin collected | Short, bright "ding" |
| Correct disaster choice | Triumphant fanfare (short) |
| Wrong disaster choice | Comedic "bonk" or sad trombone |
| Dragon happy dance | Playful music snippet |
| Button tap | Soft click/pop |
| Background music | Light, upbeat loop (not distracting) — should be toggleable |
| Level start | Whoosh or "let's go" sound |

- All sounds should be cheerful and non-scary
- Background music volume should be lower than SFX
- Include a **mute/unmute** button accessible from all screens

---

## Technical Requirements

### Performance
- Target 60fps on iPad (Safari)
- Minimal asset sizes — optimize sprites and audio
- Preload assets for the current and next level during gameplay

### Responsive Layout
- Primary target: iPad (1024x768 / 2048x1536 retina)
- Should scale reasonably on other tablet sizes and desktop browsers
- Game canvas should maintain aspect ratio (16:9 or 4:3) with letterboxing if needed
- Touch and keyboard input should both work simultaneously

### State Management
- Track across sessions (localStorage):
  - Highest level reached
  - Total coins collected (lifetime)
  - Sound on/off preference
- Track per-level (in memory):
  - Current coin count
  - Current level number

### Code Architecture
```
src/
├── main.ts                  # Entry point, initializes game
├── game/
│   ├── Game.ts              # Main game controller, scene management
│   ├── scenes/
│   │   ├── TitleScene.ts    # Title/menu screen
│   │   ├── GameplayScene.ts # Core side-scrolling gameplay
│   │   ├── DisasterScene.ts # Disaster choice UI overlay
│   │   ├── InterludeScene.ts# Between-level dragon interaction
│   │   └── GameOverScene.ts # Win screen after final level
│   ├── entities/
│   │   ├── Dragon.ts        # Dragon character, animations, physics
│   │   ├── Coin.ts          # Coin entity, collection logic
│   │   └── Disaster.ts      # Disaster obstacle entity
│   ├── systems/
│   │   ├── InputManager.ts  # Unified touch + keyboard input
│   │   ├── ScrollManager.ts # World scrolling logic
│   │   ├── LevelGenerator.ts# Procedural level generation
│   │   └── AudioManager.ts  # Sound loading and playback
│   ├── ui/
│   │   ├── HUD.ts           # Coin count, level number display
│   │   ├── Button.ts        # Reusable large-tap-target button
│   │   └── TransitionEffect.ts # Screen transitions
│   └── config/
│       ├── levels.ts        # Difficulty curve parameters per level
│       └── constants.ts     # Game-wide constants (speeds, sizes)
├── assets/
│   ├── sprites/             # Dragon, coins, obstacles, backgrounds
│   ├── audio/               # Sound effects and music
│   └── fonts/               # Kid-friendly fonts
└── index.html
```

---

## Implementation Priorities

Build in this order:

1. **Scaffolding:** Vite + React + Canvas setup, basic game loop rendering a rectangle on screen
2. **Dragon + Movement:** Render dragon, implement touch drag + arrow key input for vertical movement
3. **Scrolling World:** Auto-scrolling background with parallax, ground/sky boundaries
4. **Coins:** Spawn coins, detect collection, play sound, update HUD counter
5. **Disaster Choice:** Stop scrolling at end of level, show 3 buttons, random correct answer
6. **Success/Fail Flows:** Correct animation + advance, wrong animation + retry
7. **Interlude Screen:** Tap dragon for happy dance, "Next Level" button
8. **Level Progression:** Implement difficulty curve (speed, length, coin density)
9. **Title Screen & Game Over:** Menu, play button, win screen
10. **Polish:** Animations, particles, sound effects, transitions, localStorage persistence
11. **Asset Replacement:** Swap placeholder art for final sprites (or use AI-generated/free assets)

---

## Placeholder Art Strategy

For initial development, use simple colored shapes and basic sprites:
- Dragon: colored rectangle or simple SVG dragon silhouette
- Coins: yellow circles
- Disasters: red/orange rectangles
- Background: gradient sky + green ground rectangle

Replace with proper art assets in the polish phase. Free asset sources: OpenGameArt.org, Kenney.nl, or AI-generated sprites.

---

## Open Questions / Future Considerations

- **Coin shop:** Could coins eventually buy dragon skins, hats, or accessories? (Not in v1, but worth architecting for)
- **Multiple dragons:** Could the player unlock different dragon characters? (Future feature)
- **Reading level:** Since the target age is 4–8, some players can't read yet. Consider adding **audio narration** or **icons** alongside the "go through / over / under" text
- **Accessibility:** Consider adding visual-only cues (not just sound) for all feedback, for hearing-impaired players
