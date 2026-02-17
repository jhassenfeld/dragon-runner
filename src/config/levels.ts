import { BASE_SCROLL_SPEED, BASE_LEVEL_LENGTH } from './constants';

export interface LevelConfig {
  level: number;
  scrollSpeed: number;
  levelLength: number;
  coinDensity: number; // coins per 1000px of level length
  coinPatterns: ('line' | 'arc' | 'zigzag' | 'cluster')[];
  disasterType: string;
}

const DISASTER_TYPES = ['fire', 'rocks', 'water', 'thorns', 'ice'];

const PATTERN_PROGRESSION: ('line' | 'arc' | 'zigzag' | 'cluster')[][] = [
  ['line', 'cluster'],                    // levels 1-4
  ['line', 'arc', 'cluster'],             // levels 5-9
  ['line', 'arc', 'zigzag', 'cluster'],   // levels 10+
];

export function getLevelConfig(level: number): LevelConfig {
  const t = Math.min((level - 1) / 19, 1); // 0 at level 1, 1 at level 20

  // Scroll speed: ramps from 1x to 1.8x
  const scrollSpeed = BASE_SCROLL_SPEED * (1 + t * 0.8);

  // Level length: ramps from 1x to 2x
  const levelLength = BASE_LEVEL_LENGTH * (1 + t * 1.0);

  // Coin density: starts high (8), decreases to 5
  const coinDensity = 8 - t * 3;

  // Patterns get more complex
  let patternIndex: number;
  if (level <= 4) patternIndex = 0;
  else if (level <= 9) patternIndex = 1;
  else patternIndex = 2;

  const coinPatterns = PATTERN_PROGRESSION[patternIndex];

  // Cycle through disaster types
  const disasterType = DISASTER_TYPES[(level - 1) % DISASTER_TYPES.length];

  return {
    level,
    scrollSpeed,
    levelLength,
    coinDensity,
    coinPatterns,
    disasterType,
  };
}

export const TOTAL_LEVELS = 20;
