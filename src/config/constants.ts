// === Design canvas size (all game coords use this) ===
export const CANVAS_WIDTH = 1024;
export const CANVAS_HEIGHT = 768;
export const ASPECT_RATIO = CANVAS_WIDTH / CANVAS_HEIGHT;

// === Dragon ===
export const DRAGON_X_PERCENT = 0.25; // fixed horizontal position (fraction of canvas width)
export const DRAGON_WIDTH = 64;
export const DRAGON_HEIGHT = 48;
export const DRAGON_MOVE_SPEED = 400; // pixels per second
export const DRAGON_COLOR = '#44BB44';
export const DRAGON_EYE_COLOR = '#FFFFFF';
export const DRAGON_PUPIL_COLOR = '#222222';
export const DRAGON_WING_COLOR = '#33AA33';

// === Play area (vertical bounds for dragon/coins) ===
export const SKY_TOP = 60; // top of play area (below HUD)
export const GROUND_BOTTOM = CANVAS_HEIGHT - 80; // bottom of play area (above ground)

// === Coins ===
export const COIN_RADIUS = 14;
export const COIN_COLOR = '#FFD700';
export const COIN_OUTLINE_COLOR = '#DAA520';
export const COIN_COLLECT_DURATION = 300; // ms for collect animation

// === Disaster ===
export const DISASTER_WIDTH = 120;
export const DISASTER_HEIGHT = GROUND_BOTTOM - SKY_TOP;
export const DISASTER_COLORS: Record<string, string> = {
  fire: '#FF4500',
  rocks: '#8B7355',
  water: '#1E90FF',
  thorns: '#228B22',
  ice: '#87CEEB',
};

// === Scrolling ===
export const BASE_SCROLL_SPEED = 150; // pixels per second at level 1
export const BASE_LEVEL_LENGTH = 3000; // pixels at level 1

// === Parallax layer speeds (fraction of main scroll speed) ===
export const PARALLAX_FAR = 0.2;
export const PARALLAX_MID = 0.5;
export const PARALLAX_NEAR = 1.0;

// === Colors ===
export const SKY_COLOR_TOP = '#87CEEB';
export const SKY_COLOR_BOTTOM = '#E0F0FF';
export const GROUND_COLOR = '#5DBE5D';
export const GROUND_DARK_COLOR = '#4EA64E';
export const HILL_COLOR_FAR = '#A8D8A8';
export const HILL_COLOR_NEAR = '#7BC67B';

// === UI ===
export const HUD_FONT = 'bold 24px Arial, sans-serif';
export const HUD_COLOR = '#FFFFFF';
export const HUD_BG_COLOR = 'rgba(0, 0, 0, 0.3)';

// === Timing ===
export const FAIL_DELAY_MS = 1000; // delay before showing "Try Again"
export const SUCCESS_ANIM_MS = 1500; // how long success animation plays
export const TRANSITION_MS = 500; // fade transition duration
