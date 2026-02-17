import type { LevelConfig } from '../../config/levels';
import { SKY_TOP, GROUND_BOTTOM, COIN_RADIUS } from '../../config/constants';
import { Coin } from '../entities/Coin';
import { Disaster } from '../entities/Disaster';

const PLAY_TOP = SKY_TOP + 40;
const PLAY_BOTTOM = GROUND_BOTTOM - 40;

export interface GeneratedLevel {
  coins: Coin[];
  disaster: Disaster;
}

export function generateLevel(config: LevelConfig): GeneratedLevel {
  const coins: Coin[] = [];
  const totalCoins = Math.floor((config.levelLength / 1000) * config.coinDensity);

  // Divide level into segments, place a pattern in each
  const segmentCount = Math.max(3, Math.floor(totalCoins / 4));
  const segmentLength = config.levelLength / segmentCount;

  let coinIndex = 0;
  for (let seg = 0; seg < segmentCount && coinIndex < totalCoins; seg++) {
    const segStart = seg * segmentLength + 200; // don't start at x=0
    const pattern = config.coinPatterns[Math.floor(Math.random() * config.coinPatterns.length)];
    const coinsInSegment = Math.min(Math.floor(totalCoins / segmentCount) + 1, totalCoins - coinIndex);

    const generated = generatePattern(pattern, segStart, segmentLength * 0.8, coinsInSegment);
    coins.push(...generated);
    coinIndex += generated.length;
  }

  // Create disaster at end of level
  const disaster = new Disaster(config.levelLength, config.disasterType);

  return { coins, disaster };
}

function generatePattern(
  pattern: string,
  startX: number,
  width: number,
  count: number
): Coin[] {
  const coins: Coin[] = [];
  const playHeight = PLAY_BOTTOM - PLAY_TOP;
  const centerY = (PLAY_TOP + PLAY_BOTTOM) / 2;

  switch (pattern) {
    case 'line': {
      // Horizontal line at a random height
      const y = PLAY_TOP + Math.random() * playHeight;
      const spacing = width / Math.max(count - 1, 1);
      for (let i = 0; i < count; i++) {
        coins.push(new Coin(startX + i * spacing, clampY(y)));
      }
      break;
    }

    case 'arc': {
      // Arc shape
      const baseY = PLAY_TOP + Math.random() * playHeight * 0.5 + playHeight * 0.25;
      const arcHeight = (Math.random() * 0.5 + 0.3) * playHeight;
      const direction = Math.random() > 0.5 ? -1 : 1;
      const spacing = width / Math.max(count - 1, 1);
      for (let i = 0; i < count; i++) {
        const t = count > 1 ? i / (count - 1) : 0.5;
        const y = baseY + direction * Math.sin(t * Math.PI) * arcHeight * 0.5;
        coins.push(new Coin(startX + i * spacing, clampY(y)));
      }
      break;
    }

    case 'zigzag': {
      // Zigzag pattern
      const topY = PLAY_TOP + playHeight * 0.2;
      const bottomY = PLAY_BOTTOM - playHeight * 0.2;
      const spacing = width / Math.max(count - 1, 1);
      for (let i = 0; i < count; i++) {
        const y = i % 2 === 0 ? topY : bottomY;
        coins.push(new Coin(startX + i * spacing, clampY(y)));
      }
      break;
    }

    case 'cluster': {
      // Clustered group
      const clusterCenterX = startX + width * 0.5;
      const clusterCenterY = PLAY_TOP + Math.random() * playHeight;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2;
        const radius = 20 + Math.random() * 30;
        const x = clusterCenterX + Math.cos(angle) * radius;
        const y = clusterCenterY + Math.sin(angle) * radius;
        coins.push(new Coin(x, clampY(y)));
      }
      break;
    }

    default: {
      // Fallback: random scatter
      for (let i = 0; i < count; i++) {
        const x = startX + Math.random() * width;
        const y = PLAY_TOP + Math.random() * playHeight;
        coins.push(new Coin(x, clampY(y)));
      }
    }
  }

  return coins;
}

function clampY(y: number): number {
  return Math.max(PLAY_TOP + COIN_RADIUS, Math.min(PLAY_BOTTOM - COIN_RADIUS, y));
}
