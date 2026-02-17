interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

export class ParticleEffect {
  private particles: Particle[] = [];

  /** Emit a burst of celebratory particles at (x, y) */
  emit(x: number, y: number, count = 20) {
    const colors = ['#FFD700', '#FF6347', '#7CFC00', '#FF69B4', '#00BFFF', '#FFE066'];

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.3;
      const speed = 80 + Math.random() * 120;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 50,
        life: 0,
        maxLife: 0.6 + Math.random() * 0.6,
        size: 3 + Math.random() * 5,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
  }

  /** Emit sparkles at (x, y) — smaller, shorter-lived */
  sparkle(x: number, y: number, count = 8) {
    const colors = ['#FFD700', '#FFF8DC', '#FFFACD'];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 30 + Math.random() * 60;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 0.3 + Math.random() * 0.3,
        size: 2 + Math.random() * 3,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
  }

  get active(): boolean {
    return this.particles.length > 0;
  }

  update(dt: number) {
    for (const p of this.particles) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 120 * dt; // gravity
      p.life += dt;
    }
    // Remove dead particles
    this.particles = this.particles.filter((p) => p.life < p.maxLife);
  }

  render(ctx: CanvasRenderingContext2D) {
    for (const p of this.particles) {
      const alpha = 1 - p.life / p.maxLife;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;

      // Draw as star shape
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.life * 5);
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const angle = (i * Math.PI) / 2;
        ctx.lineTo(Math.cos(angle) * p.size, Math.sin(angle) * p.size);
        ctx.lineTo(
          Math.cos(angle + Math.PI / 4) * p.size * 0.4,
          Math.sin(angle + Math.PI / 4) * p.size * 0.4
        );
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  }

  clear() {
    this.particles = [];
  }
}
