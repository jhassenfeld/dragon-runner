import {
  DRAGON_X_PERCENT,
  DRAGON_WIDTH,
  DRAGON_HEIGHT,
  DRAGON_MOVE_SPEED,
  DRAGON_COLOR,
  DRAGON_WING_COLOR,
  DRAGON_EYE_COLOR,
  DRAGON_PUPIL_COLOR,
  SKY_TOP,
  GROUND_BOTTOM,
  CANVAS_WIDTH,
} from '../../config/constants';

export type DragonAnimation =
  | 'idle'
  | 'flying'
  | 'knockedOut'
  | 'happyDance'
  | 'goOver'
  | 'goUnder'
  | 'goThrough';

export class Dragon {
  x: number;
  y: number;
  width = DRAGON_WIDTH;
  height = DRAGON_HEIGHT;
  animation: DragonAnimation = 'idle';

  // Animation state
  private bobTime = 0;
  private wingTime = 0;
  private knockedOutAngle = 0;
  private danceTime = 0;

  // Success animation
  private successProgress = 0;
  private successStartY = 0;

  constructor() {
    this.x = CANVAS_WIDTH * DRAGON_X_PERCENT;
    this.y = (SKY_TOP + GROUND_BOTTOM) / 2;
  }

  reset() {
    this.y = (SKY_TOP + GROUND_BOTTOM) / 2;
    this.animation = 'flying';
    this.successProgress = 0;
    this.knockedOutAngle = 0;
  }

  update(dt: number, verticalInput: number) {
    this.bobTime += dt;
    this.wingTime += dt;

    if (this.animation === 'flying' || this.animation === 'idle') {
      // Move vertically based on input
      this.y += verticalInput * DRAGON_MOVE_SPEED * dt;

      // Clamp to play area
      this.y = Math.max(SKY_TOP + this.height / 2, Math.min(GROUND_BOTTOM - this.height / 2, this.y));
    }

    if (this.animation === 'knockedOut') {
      this.knockedOutAngle = Math.min(this.knockedOutAngle + dt * 3, Math.PI / 4);
    }

    if (this.animation === 'happyDance') {
      this.danceTime += dt * 6;
    }

    if (this.animation === 'goOver' || this.animation === 'goUnder' || this.animation === 'goThrough') {
      this.successProgress = Math.min(this.successProgress + dt / 1.2, 1);
    }
  }

  startSuccessAnimation(type: 'goOver' | 'goUnder' | 'goThrough') {
    this.animation = type;
    this.successProgress = 0;
    this.successStartY = this.y;
  }

  startKnockedOut() {
    this.animation = 'knockedOut';
    this.knockedOutAngle = 0;
  }

  startHappyDance() {
    this.animation = 'happyDance';
    this.danceTime = 0;
  }

  /** Get the hitbox rect for collision detection */
  getHitbox() {
    return {
      x: this.x - this.width / 2 + 4,
      y: this.y - this.height / 2 + 4,
      width: this.width - 8,
      height: this.height - 8,
    };
  }

  render(ctx: CanvasRenderingContext2D) {
    ctx.save();
    ctx.translate(this.x, this.y);

    // Apply animation transforms
    if (this.animation === 'idle') {
      ctx.translate(0, Math.sin(this.bobTime * 2) * 4);
    }

    if (this.animation === 'knockedOut') {
      ctx.rotate(this.knockedOutAngle);
      ctx.translate(0, 10);
    }

    if (this.animation === 'happyDance') {
      const bounce = Math.abs(Math.sin(this.danceTime)) * 15;
      const wiggle = Math.sin(this.danceTime * 1.5) * 0.15;
      ctx.translate(0, -bounce);
      ctx.rotate(wiggle);
    }

    if (this.animation === 'goOver') {
      const t = this.successProgress;
      ctx.translate(t * 200, -Math.sin(t * Math.PI) * 150);
    } else if (this.animation === 'goUnder') {
      const t = this.successProgress;
      ctx.translate(t * 200, Math.sin(t * Math.PI) * 80);
    } else if (this.animation === 'goThrough') {
      const t = this.successProgress;
      ctx.translate(t * 250, 0);
    }

    const w = this.width;
    const h = this.height;

    // Body (rounded rectangle)
    ctx.fillStyle = DRAGON_COLOR;
    ctx.beginPath();
    ctx.roundRect(-w / 2, -h / 2, w, h, 12);
    ctx.fill();
    ctx.strokeStyle = '#2D8A2D';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Belly (lighter)
    ctx.fillStyle = '#88DD88';
    ctx.beginPath();
    ctx.ellipse(0, 4, w * 0.3, h * 0.3, 0, 0, Math.PI * 2);
    ctx.fill();

    // Wing
    const wingFlap = Math.sin(this.wingTime * 8) * 12;
    ctx.fillStyle = DRAGON_WING_COLOR;
    ctx.beginPath();
    ctx.moveTo(-5, -h / 2 + 5);
    ctx.lineTo(-15, -h / 2 - 15 + wingFlap);
    ctx.lineTo(10, -h / 2 - 5 + wingFlap * 0.5);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#2D8A2D';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Eye
    ctx.fillStyle = DRAGON_EYE_COLOR;
    ctx.beginPath();
    ctx.arc(w / 2 - 14, -6, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#2D8A2D';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Pupil
    ctx.fillStyle = DRAGON_PUPIL_COLOR;
    ctx.beginPath();
    ctx.arc(w / 2 - 12, -6, 3, 0, Math.PI * 2);
    ctx.fill();

    // Mouth / smile
    ctx.strokeStyle = '#2D8A2D';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(w / 2 - 8, 4, 6, 0, Math.PI * 0.7);
    ctx.stroke();

    // Tail
    ctx.strokeStyle = DRAGON_COLOR;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-w / 2, 0);
    ctx.bezierCurveTo(-w / 2 - 15, -10, -w / 2 - 20, 10, -w / 2 - 12, 15);
    ctx.stroke();

    // Small horns
    ctx.fillStyle = '#DAA520';
    ctx.beginPath();
    ctx.moveTo(w / 2 - 20, -h / 2);
    ctx.lineTo(w / 2 - 17, -h / 2 - 8);
    ctx.lineTo(w / 2 - 14, -h / 2);
    ctx.fill();

    // Knocked out stars
    if (this.animation === 'knockedOut') {
      const starTime = this.bobTime * 3;
      for (let i = 0; i < 3; i++) {
        const angle = starTime + (i * Math.PI * 2) / 3;
        const sx = Math.cos(angle) * 25;
        const sy = -h / 2 - 20 + Math.sin(angle * 2) * 5;
        this.drawStar(ctx, sx, sy, 5, '#FFD700');
      }
    }

    ctx.restore();
  }

  private drawStar(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string) {
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const angle = (i * Math.PI * 2) / 5 - Math.PI / 2;
      const outerX = x + Math.cos(angle) * size;
      const outerY = y + Math.sin(angle) * size;
      const innerAngle = angle + Math.PI / 5;
      const innerX = x + Math.cos(innerAngle) * (size * 0.4);
      const innerY = y + Math.sin(innerAngle) * (size * 0.4);

      if (i === 0) ctx.moveTo(outerX, outerY);
      else ctx.lineTo(outerX, outerY);
      ctx.lineTo(innerX, innerY);
    }
    ctx.closePath();
    ctx.fill();
  }
}
