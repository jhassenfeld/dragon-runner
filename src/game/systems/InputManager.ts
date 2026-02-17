/**
 * InputManager — unified touch + keyboard input.
 * Exposes getVerticalInput() returning -1 (up) to 1 (down), or 0 (idle).
 */
export class InputManager {
  private keysDown = new Set<string>();
  private pointerActive = false;
  private pointerStartY = 0;
  private pointerCurrentY = 0;
  private dragSensitivity = 0.5; // how much pointer delta maps to input
  private canvas: HTMLCanvasElement;
  private scaleY = 1;

  // Click/tap detection
  private _lastClickX = 0;
  private _lastClickY = 0;
  private _clickConsumed = true;
  private pointerStartTime = 0;
  private pointerMoved = false;

  constructor(canvas: HTMLCanvasElement, scaleY: number) {
    this.canvas = canvas;
    this.scaleY = scaleY;

    // Keyboard
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);

    // Pointer (works for touch + mouse)
    canvas.addEventListener('pointerdown', this.onPointerDown);
    canvas.addEventListener('pointermove', this.onPointerMove);
    canvas.addEventListener('pointerup', this.onPointerUp);
    canvas.addEventListener('pointercancel', this.onPointerUp);

    // Prevent scrolling on touch
    canvas.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
    canvas.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
  }

  updateScale(scaleY: number) {
    this.scaleY = scaleY;
  }

  /** Returns vertical input: -1 (full up) to 1 (full down), 0 = idle */
  getVerticalInput(): number {
    // Keyboard takes priority
    const up = this.keysDown.has('ArrowUp') || this.keysDown.has('w') || this.keysDown.has('W');
    const down = this.keysDown.has('ArrowDown') || this.keysDown.has('s') || this.keysDown.has('S');

    if (up && !down) return -1;
    if (down && !up) return 1;

    // Touch/mouse drag
    if (this.pointerActive) {
      const delta = (this.pointerCurrentY - this.pointerStartY) / (100 * this.scaleY);
      const clamped = Math.max(-1, Math.min(1, delta * this.dragSensitivity));
      // Update start to current for continuous drag feel
      this.pointerStartY = this.pointerCurrentY;
      return clamped;
    }

    return 0;
  }

  /** Returns the last click/tap position in canvas coordinates, or null if no pending click */
  consumeClick(): { x: number; y: number } | null {
    if (this._clickConsumed) return null;
    this._clickConsumed = true;
    return { x: this._lastClickX, y: this._lastClickY };
  }

  destroy() {
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    this.canvas.removeEventListener('pointerdown', this.onPointerDown);
    this.canvas.removeEventListener('pointermove', this.onPointerMove);
    this.canvas.removeEventListener('pointerup', this.onPointerUp);
    this.canvas.removeEventListener('pointercancel', this.onPointerUp);
  }

  // --- Private handlers ---

  private onKeyDown = (e: KeyboardEvent) => {
    this.keysDown.add(e.key);
  };

  private onKeyUp = (e: KeyboardEvent) => {
    this.keysDown.delete(e.key);
  };

  private onPointerDown = (e: PointerEvent) => {
    this.pointerActive = true;
    this.pointerStartY = e.clientY;
    this.pointerCurrentY = e.clientY;
    this.pointerStartTime = Date.now();
    this.pointerMoved = false;
  };

  private onPointerMove = (e: PointerEvent) => {
    if (this.pointerActive) {
      this.pointerCurrentY = e.clientY;
      const dist = Math.abs(e.clientY - this.pointerStartY);
      if (dist > 5) this.pointerMoved = true;
    }
  };

  private onPointerUp = (e: PointerEvent) => {
    // Detect taps (short, no significant movement)
    const elapsed = Date.now() - this.pointerStartTime;
    if (!this.pointerMoved && elapsed < 300) {
      const rect = this.canvas.getBoundingClientRect();
      this._lastClickX = (e.clientX - rect.left) / this.scaleY; // scale is uniform
      this._lastClickY = (e.clientY - rect.top) / this.scaleY;
      this._clickConsumed = false;
    }
    this.pointerActive = false;
  };
}
