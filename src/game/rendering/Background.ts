import {
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
  SKY_COLOR_TOP,
  SKY_COLOR_BOTTOM,
  GROUND_COLOR,
  GROUND_DARK_COLOR,
  GROUND_BOTTOM,
  HILL_COLOR_FAR,
  HILL_COLOR_NEAR,
  PARALLAX_FAR,
  PARALLAX_MID,
} from '../../config/constants';

export class Background {
  /** Render the full parallax background */
  render(ctx: CanvasRenderingContext2D, worldOffset: number) {
    // Sky gradient
    const skyGrad = ctx.createLinearGradient(0, 0, 0, GROUND_BOTTOM);
    skyGrad.addColorStop(0, SKY_COLOR_TOP);
    skyGrad.addColorStop(1, SKY_COLOR_BOTTOM);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, CANVAS_WIDTH, GROUND_BOTTOM);

    // Clouds (far layer)
    this.renderClouds(ctx, worldOffset * PARALLAX_FAR);

    // Far hills
    this.renderHills(ctx, worldOffset * PARALLAX_FAR, GROUND_BOTTOM - 60, 80, HILL_COLOR_FAR, 300);

    // Near hills
    this.renderHills(ctx, worldOffset * PARALLAX_MID, GROUND_BOTTOM - 20, 50, HILL_COLOR_NEAR, 200);

    // Ground
    ctx.fillStyle = GROUND_COLOR;
    ctx.fillRect(0, GROUND_BOTTOM, CANVAS_WIDTH, CANVAS_HEIGHT - GROUND_BOTTOM);

    // Ground top line
    ctx.fillStyle = GROUND_DARK_COLOR;
    ctx.fillRect(0, GROUND_BOTTOM, CANVAS_WIDTH, 4);

    // Ground texture (simple lines)
    ctx.strokeStyle = GROUND_DARK_COLOR;
    ctx.lineWidth = 1;
    const groundLineSpacing = 40;
    const groundOffset = -(worldOffset % groundLineSpacing);
    for (let x = groundOffset; x < CANVAS_WIDTH; x += groundLineSpacing) {
      ctx.beginPath();
      ctx.moveTo(x, GROUND_BOTTOM + 15);
      ctx.lineTo(x + 20, GROUND_BOTTOM + 15);
      ctx.stroke();
    }
  }

  private renderClouds(ctx: CanvasRenderingContext2D, offset: number) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    const cloudPositions = [
      { baseX: 100, y: 60, w: 100, h: 35 },
      { baseX: 400, y: 100, w: 130, h: 40 },
      { baseX: 700, y: 40, w: 90, h: 30 },
      { baseX: 1050, y: 80, w: 110, h: 35 },
      { baseX: 1350, y: 55, w: 120, h: 38 },
    ];

    for (const cloud of cloudPositions) {
      // Wrap cloud positions so they loop
      const x = ((cloud.baseX - offset) % (CANVAS_WIDTH + 200)) - 100;
      // Draw cloud as overlapping ellipses
      ctx.beginPath();
      ctx.ellipse(x, cloud.y, cloud.w / 2, cloud.h / 2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(x - cloud.w * 0.25, cloud.y + 5, cloud.w * 0.35, cloud.h * 0.4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(x + cloud.w * 0.25, cloud.y + 3, cloud.w * 0.3, cloud.h * 0.35, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  private renderHills(
    ctx: CanvasRenderingContext2D,
    offset: number,
    baseY: number,
    height: number,
    color: string,
    hillWidth: number
  ) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, GROUND_BOTTOM);

    const startX = -(offset % hillWidth) - hillWidth;
    for (let x = startX; x < CANVAS_WIDTH + hillWidth; x += hillWidth) {
      ctx.lineTo(x, baseY);
      ctx.quadraticCurveTo(x + hillWidth / 2, baseY - height, x + hillWidth, baseY);
    }
    ctx.lineTo(CANVAS_WIDTH, GROUND_BOTTOM);
    ctx.closePath();
    ctx.fill();
  }
}
