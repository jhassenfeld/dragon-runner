import { CANVAS_WIDTH, CANVAS_HEIGHT } from '../config/constants';
import { getLevelConfig, TOTAL_LEVELS } from '../config/levels';
import type { LevelConfig } from '../config/levels';
import { Dragon } from './entities/Dragon';
import { Coin } from './entities/Coin';
import { Disaster } from './entities/Disaster';
import type { DisasterAnswer } from './entities/Disaster';
import { InputManager } from './systems/InputManager';
import { ScrollManager } from './systems/ScrollManager';
import { generateLevel } from './systems/LevelGenerator';
import { Background } from './rendering/Background';
import { ParticleEffect } from './rendering/ParticleEffect';

export type GamePhase =
  | 'title'
  | 'gameplay'
  | 'disaster'
  | 'success'
  | 'fail'
  | 'interlude'
  | 'gameover';

export interface GameCallbacks {
  onPhaseChange: (phase: GamePhase) => void;
  onCoinCollected: (total: number) => void;
  onLevelChange: (level: number) => void;
}

export class GameLoop {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private inputManager: InputManager;
  private scrollManager: ScrollManager;
  private background: Background;
  private particles: ParticleEffect;

  private dragon: Dragon;
  private coins: Coin[] = [];
  private disaster: Disaster | null = null;
  private levelConfig: LevelConfig | null = null;

  private phase: GamePhase = 'title';
  private currentLevel = 1;
  private coinCount = 0;
  private totalCoins = 0;

  private animFrame = 0;
  private lastTime = 0;
  private running = false;

  // Timers
  private failTimer = 0;
  private successTimer = 0;

  // Scale
  private scale = 1;

  callbacks: GameCallbacks | null = null;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;

    // Set canvas internal resolution
    canvas.width = CANVAS_WIDTH;
    canvas.height = CANVAS_HEIGHT;

    this.scale = this.computeScale();
    this.inputManager = new InputManager(canvas, this.scale);
    this.scrollManager = new ScrollManager();
    this.background = new Background();
    this.particles = new ParticleEffect();
    this.dragon = new Dragon();
  }

  private computeScale(): number {
    const rect = this.canvas.getBoundingClientRect();
    return rect.width / CANVAS_WIDTH;
  }

  updateScale() {
    this.scale = this.computeScale();
    this.inputManager.updateScale(this.scale);
  }

  start() {
    this.running = true;
    this.lastTime = performance.now();
    this.loop(this.lastTime);
  }

  stop() {
    this.running = false;
    if (this.animFrame) cancelAnimationFrame(this.animFrame);
  }

  destroy() {
    this.stop();
    this.inputManager.destroy();
  }

  // === Phase transitions ===

  setPhase(phase: GamePhase) {
    this.phase = phase;
    this.callbacks?.onPhaseChange(phase);
  }

  startGame() {
    this.currentLevel = 1;
    this.totalCoins = 0;
    this.startLevel(1);
  }

  startLevel(level: number) {
    this.currentLevel = level;
    this.coinCount = 0;
    this.levelConfig = getLevelConfig(level);

    const generated = generateLevel(this.levelConfig);
    this.coins = generated.coins;
    this.disaster = generated.disaster;

    this.scrollManager.reset(this.levelConfig.scrollSpeed);
    this.dragon.reset();
    this.particles.clear();

    this.callbacks?.onLevelChange(level);
    this.callbacks?.onCoinCollected(this.coinCount);
    this.setPhase('gameplay');
  }

  retryLevel() {
    this.startLevel(this.currentLevel);
  }

  handleDisasterChoice(choice: DisasterAnswer) {
    if (!this.disaster) return;

    if (choice === this.disaster.correctAnswer) {
      // Success!
      const animType = choice === 'over' ? 'goOver' : choice === 'under' ? 'goUnder' : 'goThrough';
      this.dragon.startSuccessAnimation(animType);
      this.particles.emit(this.dragon.x, this.dragon.y, 30);
      this.successTimer = 0;
      this.setPhase('success');
    } else {
      // Fail!
      this.dragon.startKnockedOut();
      this.failTimer = 0;
      this.setPhase('fail');
    }
  }

  nextLevel() {
    this.startLevel(this.currentLevel + 1);
  }

  getTotalCoins() {
    return this.totalCoins;
  }

  getCurrentLevel() {
    return this.currentLevel;
  }

  getCoinCount() {
    return this.coinCount;
  }

  getDragon() {
    return this.dragon;
  }

  // === Main loop ===

  private loop = (time: number) => {
    if (!this.running) return;

    const dt = Math.min((time - this.lastTime) / 1000, 0.05); // cap delta
    this.lastTime = time;

    this.update(dt);
    this.render();

    this.animFrame = requestAnimationFrame(this.loop);
  };

  private update(dt: number) {
    switch (this.phase) {
      case 'title':
        this.dragon.animation = 'idle';
        this.dragon.update(dt, 0);
        break;

      case 'gameplay':
        this.updateGameplay(dt);
        break;

      case 'disaster':
        // Paused, waiting for player choice
        this.dragon.animation = 'idle';
        this.dragon.update(dt, 0);
        this.disaster?.update(dt);
        break;

      case 'success':
        this.updateSuccess(dt);
        break;

      case 'fail':
        this.updateFail(dt);
        break;

      case 'interlude':
        this.dragon.update(dt, 0);
        break;

      case 'gameover':
        this.dragon.animation = 'happyDance';
        this.dragon.update(dt, 0);
        break;
    }

    this.particles.update(dt);
  }

  private updateGameplay(dt: number) {
    const input = this.inputManager.getVerticalInput();
    this.dragon.animation = 'flying';
    this.dragon.update(dt, input);

    this.scrollManager.update(dt);
    const worldOffset = this.scrollManager.worldOffset;

    // Update coins
    for (const coin of this.coins) {
      coin.update(dt);

      // Collection check
      if (!coin.collected) {
        const dragonHitbox = this.dragon.getHitbox();
        const coinHitbox = coin.getHitbox(worldOffset);
        if (this.aabbOverlap(dragonHitbox, coinHitbox)) {
          coin.collect();
          this.coinCount++;
          this.totalCoins++;
          this.callbacks?.onCoinCollected(this.coinCount);
          this.particles.sparkle(
            coinHitbox.x + coinHitbox.width / 2,
            coinHitbox.y + coinHitbox.height / 2,
            6
          );
        }
      }
    }

    // Remove fully gone coins
    this.coins = this.coins.filter((c) => !c.gone);

    // Update disaster
    this.disaster?.update(dt);

    // Check if dragon reached the disaster
    if (this.levelConfig && this.disaster) {
      const disasterScreenX = this.disaster.worldX - worldOffset;
      if (disasterScreenX <= this.dragon.x + this.dragon.width / 2 + 30) {
        this.scrollManager.pause();
        this.setPhase('disaster');
      }
    }
  }

  private updateSuccess(dt: number) {
    this.successTimer += dt * 1000;
    this.dragon.update(dt, 0);

    if (this.successTimer > 1500) {
      if (this.currentLevel >= TOTAL_LEVELS) {
        this.dragon.startHappyDance();
        this.setPhase('gameover');
      } else {
        this.dragon.startHappyDance();
        this.setPhase('interlude');
      }
    }
  }

  private updateFail(dt: number) {
    this.failTimer += dt * 1000;
    this.dragon.update(dt, 0);
  }

  isFailReady(): boolean {
    return this.failTimer > 1000;
  }

  // === Rendering ===

  private render() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    switch (this.phase) {
      case 'title':
        this.renderTitle(ctx);
        break;

      case 'gameplay':
      case 'disaster':
      case 'success':
      case 'fail':
        this.renderGameplay(ctx);
        break;

      case 'interlude':
        this.renderInterlude(ctx);
        break;

      case 'gameover':
        this.renderGameOver(ctx);
        break;
    }
  }

  private renderTitle(ctx: CanvasRenderingContext2D) {
    this.background.render(ctx, performance.now() * 0.02);
    // Dragon idle in center
    ctx.save();
    const origX = this.dragon.x;
    const origY = this.dragon.y;
    this.dragon.x = CANVAS_WIDTH / 2;
    this.dragon.y = CANVAS_HEIGHT / 2 + 30;
    this.dragon.render(ctx);
    this.dragon.x = origX;
    this.dragon.y = origY;
    ctx.restore();
  }

  private renderGameplay(ctx: CanvasRenderingContext2D) {
    const worldOffset = this.scrollManager.worldOffset;

    this.background.render(ctx, worldOffset);

    // Render coins
    for (const coin of this.coins) {
      // Only render coins on screen
      const screenX = coin.x - worldOffset;
      if (screenX > -50 && screenX < CANVAS_WIDTH + 50) {
        coin.render(ctx, worldOffset);
      }
    }

    // Render disaster
    if (this.disaster) {
      const disasterScreenX = this.disaster.worldX - worldOffset;
      if (disasterScreenX < CANVAS_WIDTH + 200) {
        this.disaster.render(ctx, worldOffset);
      }
    }

    // Render dragon
    this.dragon.render(ctx);

    // Particles
    this.particles.render(ctx);

    // Dim overlay for fail
    if (this.phase === 'fail') {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    }
  }

  private renderInterlude(ctx: CanvasRenderingContext2D) {
    // Nice background
    this.background.render(ctx, this.currentLevel * 500);

    // Dragon in center
    ctx.save();
    const origX = this.dragon.x;
    const origY = this.dragon.y;
    this.dragon.x = CANVAS_WIDTH / 2;
    this.dragon.y = CANVAS_HEIGHT / 2;
    this.dragon.render(ctx);
    this.dragon.x = origX;
    this.dragon.y = origY;
    ctx.restore();

    this.particles.render(ctx);
  }

  private renderGameOver(ctx: CanvasRenderingContext2D) {
    this.background.render(ctx, performance.now() * 0.01);

    ctx.save();
    const origX = this.dragon.x;
    const origY = this.dragon.y;
    this.dragon.x = CANVAS_WIDTH / 2;
    this.dragon.y = CANVAS_HEIGHT / 2 + 40;
    this.dragon.render(ctx);
    this.dragon.x = origX;
    this.dragon.y = origY;
    ctx.restore();

    this.particles.render(ctx);
  }

  /** Handle taps on the dragon during interlude */
  handleInterludeTap(canvasX: number, canvasY: number): boolean {
    // Check if tap is near the dragon (center of screen during interlude)
    const dragonCenterX = CANVAS_WIDTH / 2;
    const dragonCenterY = CANVAS_HEIGHT / 2;
    const dist = Math.sqrt(
      (canvasX - dragonCenterX) ** 2 + (canvasY - dragonCenterY) ** 2
    );

    if (dist < 80) {
      this.dragon.startHappyDance();
      this.particles.emit(dragonCenterX, dragonCenterY - 30, 15);
      return true;
    }
    return false;
  }

  // === Helpers ===

  private aabbOverlap(
    a: { x: number; y: number; width: number; height: number },
    b: { x: number; y: number; width: number; height: number }
  ): boolean {
    return (
      a.x < b.x + b.width &&
      a.x + a.width > b.x &&
      a.y < b.y + b.height &&
      a.y + a.height > b.y
    );
  }
}
