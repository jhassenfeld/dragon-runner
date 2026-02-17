import { useRef, useEffect, useCallback } from 'react';
import { GameLoop } from '../game/GameLoop';
import type { GamePhase, GameCallbacks } from '../game/GameLoop';
import { CANVAS_WIDTH, CANVAS_HEIGHT } from '../config/constants';

interface GameCanvasProps {
  onGameLoop: (gameLoop: GameLoop) => void;
  onPhaseChange: (phase: GamePhase) => void;
  onCoinCollected: (count: number) => void;
  onLevelChange: (level: number) => void;
}

export function GameCanvas({ onGameLoop, onPhaseChange, onCoinCollected, onLevelChange }: GameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameLoopRef = useRef<GameLoop | null>(null);

  const resize = useCallback(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const parent = canvas.parentElement;
    if (!parent) return;

    const parentW = parent.clientWidth;
    const parentH = parent.clientHeight;
    const aspect = CANVAS_WIDTH / CANVAS_HEIGHT;

    let w: number, h: number;
    if (parentW / parentH > aspect) {
      h = parentH;
      w = h * aspect;
    } else {
      w = parentW;
      h = w / aspect;
    }

    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;

    gameLoopRef.current?.updateScale();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = new GameLoop(canvas);
    gameLoopRef.current = gl;

    const callbacks: GameCallbacks = {
      onPhaseChange,
      onCoinCollected,
      onLevelChange,
    };
    gl.callbacks = callbacks;

    onGameLoop(gl);
    gl.start();
    resize();

    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      gl.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={CANVAS_WIDTH}
      height={CANVAS_HEIGHT}
      style={{
        display: 'block',
        margin: '0 auto',
        touchAction: 'none',
        cursor: 'default',
      }}
    />
  );
}
