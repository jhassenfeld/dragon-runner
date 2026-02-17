# Dragon Runner — Implementation Plan

## Architecture

**Canvas** handles the game rendering (dragon, coins, scrolling world, obstacles, animations).
**React DOM** handles all UI (title screen, HUD, disaster choice buttons, interlude screen, game over).
This gives us CSS-styled large tap targets for kids + a simple requestAnimationFrame game loop.

---

## Step-by-step Build Order

### Step 1: Scaffolding
- `npm create vite@latest` with React + TypeScript template
- Set up project structure (folders for game/, components/, config/)
- Create the main `<canvas>` element inside a React component
- Get a basic `requestAnimationFrame` loop drawing a colored rectangle on screen
- Set up responsive canvas sizing (target 1024x768, maintain aspect ratio with letterboxing)

### Step 2: Dragon + Movement
- Create `Dragon` class — draws a colored rectangle/simple shape on canvas
- Idle animation: gentle vertical bobbing via sine wave
- Implement `InputManager`:
  - **Arrow keys:** hold up/down for continuous vertical movement
  - **Touch:** track pointer down + pointer move for continuous drag (delta-based)
- Dragon fixed at 25% X, vertical position clamped to play area bounds
- Smooth movement with velocity + lerp

### Step 3: Scrolling World
- Create `ScrollManager` to drive world offset
- Parallax background layers (drawn as filled rectangles/gradients):
  - Layer 1 (far): sky gradient, slow scroll
  - Layer 2 (mid): distant hills/shapes, medium scroll
  - Layer 3 (near): ground, full scroll speed
- Ground and sky boundaries define the vertical play area
- Scroll speed driven by level config

### Step 4: Coins
- Create `Coin` class — yellow circles drawn on canvas
- `LevelGenerator` produces coin positions for a level:
  - Patterns: horizontal lines, arcs, zigzags, clusters
  - Density and spread controlled by level config
- Coins scroll with the world (tied to world offset)
- AABB collision detection: dragon hitbox overlaps coin → coin collected
  - Coin plays a brief scale-up/fade-out animation
  - Coin count increments
- React `<HUD>` component overlays coin count + level number on top of canvas

### Step 5: Disaster Choice
- `Disaster` entity — a red/orange rectangle at the end of the level's scroll distance
- When the dragon reaches the disaster (world offset hits level length):
  - Scrolling stops
  - React `<DisasterChoice>` overlay appears with 3 large buttons:
    - "Go THROUGH it"
    - "Go OVER it"
    - "Go UNDER it"
  - Correct answer randomly selected (1 of 3)
- Buttons are large, colorful, CSS-styled (minimum 80x80px tap targets)

### Step 6: Success / Fail Flows
- **Correct choice:**
  - Dragon animates the action (moves up for "over", down for "under", charges forward for "through") — simple tween
  - Brief celebratory effect (expanding circles / sparkle shapes on canvas)
  - Transition to interlude after ~1.5s
- **Wrong choice:**
  - Dragon slides into obstacle, plays "knocked out" (falls over, rendered at angle + small circles above)
  - Screen dims (semi-transparent dark overlay)
  - After 1s delay, React `<RetryButton>` appears
  - Retry restarts same level — coins regenerated, disaster answer re-randomized

### Step 7: Interlude Screen
- Canvas shows dragon center-screen in idle pose
- React overlay: "Tap your dragon!" text prompt
- Tap/click on dragon triggers happy dance animation (bounce + wiggle + spin via tweened transforms)
- Each tap re-triggers the dance
- Large "Next Level" button (React) to proceed
- Optional: show total coins collected

### Step 8: Level Progression + Difficulty Curve
- `levels.ts` config — parameters per level (or formula-based):
  - Scroll speed: gradually increases
  - Level length: gradually increases
  - Coin density: gradually decreases
  - Coin pattern complexity: increases
- 20+ levels generated procedurally from these params
- Difficulty capped so it never becomes frustrating

### Step 9: Title Screen + Game Over
- **Title Screen:** React component
  - "Dragon Runner" title, large "PLAY" button
  - Background: canvas draws simple animated clouds + idle dragon
- **Game Over / Win Screen:** React component
  - "You Win!" with total coins, play-again button
  - After level 20 (or last level), transition here

### Step 10: Polish + Persistence
- localStorage: save highest level reached, total coins, sound pref
- Screen transitions (fade in/out)
- Improve placeholder art (better shapes, colors, simple particle effects)
- Audio stubs (AudioManager class ready for future sound integration)

---

## File Structure

```
src/
├── main.tsx                    # React entry point
├── App.tsx                     # Top-level app, manages game state/screens
├── game/
│   ├── GameLoop.ts             # requestAnimationFrame loop, update/render cycle
│   ├── entities/
│   │   ├── Dragon.ts           # Dragon rendering, animations, hitbox
│   │   ├── Coin.ts             # Coin rendering, collection animation
│   │   └── Disaster.ts         # Disaster obstacle rendering
│   ├── systems/
│   │   ├── InputManager.ts     # Unified touch + keyboard input
│   │   ├── ScrollManager.ts    # World scrolling, parallax layers
│   │   └── LevelGenerator.ts   # Procedural coin placement, level params
│   └── rendering/
│       ├── Background.ts       # Parallax background layers
│       └── ParticleEffect.ts   # Simple celebratory particles
├── components/
│   ├── GameCanvas.tsx          # Canvas element + React bridge to game loop
│   ├── TitleScreen.tsx         # Title menu UI
│   ├── HUD.tsx                 # Coin count + level number overlay
│   ├── DisasterChoice.tsx      # 3-button disaster choice overlay
│   ├── InterludeScreen.tsx     # Between-level dragon tap screen
│   ├── RetryOverlay.tsx        # Failure overlay with Try Again
│   └── GameOverScreen.tsx      # Win/completion screen
├── config/
│   ├── constants.ts            # Game-wide constants (speeds, sizes, colors)
│   └── levels.ts               # Per-level difficulty parameters
├── hooks/
│   └── useGameState.ts         # React state management for screens/scores
└── index.html
```

---

## Key Technical Decisions

1. **Canvas ↔ React bridge:** The `GameCanvas` component creates a `<canvas>`, passes its ref to `GameLoop`, and exposes callbacks (onLevelEnd, onCoinCollected, onDisasterReached) that update React state to show/hide overlays.

2. **Game loop:** Single `requestAnimationFrame` loop in `GameLoop.ts`. It calls `update(dt)` then `render(ctx)` on all active entities. The loop pauses when React overlays are active (disaster choice, interlude).

3. **Input:** `InputManager` listens for `pointerdown/pointermove/pointerup` (works for both touch and mouse) and `keydown/keyup`. Exposes a simple `getVerticalInput(): number` (-1 to 1) that the dragon reads each frame.

4. **Collision:** Simple AABB (axis-aligned bounding box) — no physics engine needed. Dragon rect vs coin rect.

5. **Coordinate system:** Design at 1024x768, scale canvas to fit viewport while maintaining aspect ratio. All game coordinates are in "design pixels."

6. **Level generation:** `LevelGenerator` takes level params (speed, length, coinDensity, patterns) and outputs an array of coin positions + a disaster type. Regenerated on every attempt.
