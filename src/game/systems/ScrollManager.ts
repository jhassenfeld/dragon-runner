/**
 * ScrollManager — drives the world offset and tracks level progress.
 */
export class ScrollManager {
  worldOffset = 0;
  scrollSpeed = 150; // pixels per second
  private _scrolling = true;

  get isScrolling() {
    return this._scrolling;
  }

  reset(scrollSpeed: number) {
    this.worldOffset = 0;
    this.scrollSpeed = scrollSpeed;
    this._scrolling = true;
  }

  pause() {
    this._scrolling = false;
  }

  resume() {
    this._scrolling = true;
  }

  update(dt: number) {
    if (this._scrolling) {
      this.worldOffset += this.scrollSpeed * dt;
    }
  }

  /** Returns 0..1 progress through the level */
  getProgress(levelLength: number): number {
    return Math.min(this.worldOffset / levelLength, 1);
  }
}
