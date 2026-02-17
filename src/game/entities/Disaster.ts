import {
  DISASTER_WIDTH,
  DISASTER_COLORS,
  SKY_TOP,
  GROUND_BOTTOM,
} from '../../config/constants';

export type DisasterAnswer = 'through' | 'over' | 'under';

const DISASTER_LABELS: Record<string, string> = {
  fire: '🔥 FIRE WALL',
  rocks: '🪨 BOULDERS',
  water: '🌊 RIVER',
  thorns: '🌿 THORNS',
  ice: '🧊 ICE WALL',
};

export class Disaster {
  worldX: number; // world-space position
  type: string;
  correctAnswer: DisasterAnswer;
  width = DISASTER_WIDTH;
  height = GROUND_BOTTOM - SKY_TOP;

  private pulseTime = 0;

  constructor(worldX: number, type: string) {
    this.worldX = worldX;
    this.type = type;
    // Randomly pick correct answer
    const answers: DisasterAnswer[] = ['through', 'over', 'under'];
    this.correctAnswer = answers[Math.floor(Math.random() * 3)];
  }

  update(dt: number) {
    this.pulseTime += dt;
  }

  render(ctx: CanvasRenderingContext2D, worldOffset: number) {
    const screenX = this.worldX - worldOffset;
    const y = SKY_TOP;

    const pulse = Math.sin(this.pulseTime * 3) * 0.1 + 0.9;

    ctx.save();

    // Main block
    const color = DISASTER_COLORS[this.type] || '#FF4500';
    ctx.fillStyle = color;
    ctx.globalAlpha = pulse;
    ctx.fillRect(screenX, y, this.width, this.height);

    // Darker border
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 3;
    ctx.strokeRect(screenX, y, this.width, this.height);

    // Warning stripes
    ctx.globalAlpha = 0.3;
    ctx.fillStyle = '#000';
    const stripeWidth = 15;
    for (let i = 0; i < this.height; i += stripeWidth * 2) {
      ctx.fillRect(screenX, y + i, this.width, stripeWidth);
    }

    // Label
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#FFF';
    ctx.font = 'bold 14px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const label = DISASTER_LABELS[this.type] || '⚠️ DANGER';

    // Text background
    ctx.fillStyle = 'rgba(0,0,0,0.6)';
    const textWidth = ctx.measureText(label).width + 16;
    ctx.fillRect(screenX + this.width / 2 - textWidth / 2, y + this.height / 2 - 14, textWidth, 28);

    ctx.fillStyle = '#FFF';
    ctx.fillText(label, screenX + this.width / 2, y + this.height / 2);

    ctx.restore();
  }
}
