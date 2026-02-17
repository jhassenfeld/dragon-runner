import { COIN_RADIUS, COIN_COLOR, COIN_OUTLINE_COLOR, COIN_COLLECT_DURATION } from '../../config/constants';

export class Coin {
  x: number; // world-space x
  y: number;
  radius = COIN_RADIUS;
  collected = false;

  // Animation
  private collectTimer = 0;
  private shimmerTime = 0;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
    this.shimmerTime = Math.random() * Math.PI * 2; // random phase
  }

  /** Returns true while the collect animation is still playing */
  get animating(): boolean {
    return this.collected && this.collectTimer < COIN_COLLECT_DURATION;
  }

  /** Returns true when fully gone */
  get gone(): boolean {
    return this.collected && this.collectTimer >= COIN_COLLECT_DURATION;
  }

  collect() {
    if (!this.collected) {
      this.collected = true;
      this.collectTimer = 0;
    }
  }

  update(dt: number) {
    this.shimmerTime += dt;
    if (this.collected) {
      this.collectTimer += dt * 1000;
    }
  }

  /** Get hitbox for collision (circle approximated as square) */
  getHitbox(worldOffset: number) {
    return {
      x: this.x - worldOffset - this.radius,
      y: this.y - this.radius,
      width: this.radius * 2,
      height: this.radius * 2,
    };
  }

  render(ctx: CanvasRenderingContext2D, worldOffset: number) {
    if (this.gone) return;

    const screenX = this.x - worldOffset;
    const screenY = this.y;

    ctx.save();
    ctx.translate(screenX, screenY);

    if (this.collected) {
      // Pop & fade animation
      const t = this.collectTimer / COIN_COLLECT_DURATION;
      const scale = 1 + t * 0.8;
      const alpha = 1 - t;
      ctx.globalAlpha = alpha;
      ctx.scale(scale, scale);
    }

    // Coin body
    ctx.fillStyle = COIN_COLOR;
    ctx.beginPath();
    ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
    ctx.fill();

    // Outline
    ctx.strokeStyle = COIN_OUTLINE_COLOR;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Inner circle
    ctx.strokeStyle = COIN_OUTLINE_COLOR;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, this.radius * 0.6, 0, Math.PI * 2);
    ctx.stroke();

    // Shimmer highlight
    const shimmer = Math.sin(this.shimmerTime * 3) * 0.3 + 0.3;
    ctx.fillStyle = `rgba(255, 255, 255, ${shimmer})`;
    ctx.beginPath();
    ctx.arc(-3, -3, this.radius * 0.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}
