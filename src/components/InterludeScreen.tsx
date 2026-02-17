import React, { useCallback, useRef } from 'react';
import { GameLoop } from '../game/GameLoop';
import { CANVAS_WIDTH, CANVAS_HEIGHT } from '../config/constants';

interface InterludeScreenProps {
  gameLoop: GameLoop | null;
  level: number;
  totalCoins: number;
  onNextLevel: () => void;
}

export const InterludeScreen: React.FC<InterludeScreenProps> = ({
  gameLoop,
  level,
  totalCoins,
  onNextLevel,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleTap = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      if (!gameLoop || !containerRef.current) return;

      // Get tap position relative to the canvas
      const rect = containerRef.current.getBoundingClientRect();
      let clientX: number, clientY: number;

      if ('touches' in e) {
        clientX = e.touches[0]?.clientX ?? (e as React.TouchEvent).changedTouches[0].clientX;
        clientY = e.touches[0]?.clientY ?? (e as React.TouchEvent).changedTouches[0].clientY;
      } else {
        clientX = e.clientX;
        clientY = e.clientY;
      }

      const scaleX = CANVAS_WIDTH / rect.width;
      const scaleY = CANVAS_HEIGHT / rect.height;
      const canvasX = (clientX - rect.left) * scaleX;
      const canvasY = (clientY - rect.top) * scaleY;

      gameLoop.handleInterludeTap(canvasX, canvasY);
    },
    [gameLoop]
  );

  return (
    <div
      ref={containerRef}
      style={styles.container}
      onClick={handleTap}
    >
      <h2 style={styles.title}>Great job! 🎉</h2>
      <p style={styles.tapPrompt}>👆 Tap your dragon!</p>
      <p style={styles.coins}>🪙 Total coins: {totalCoins}</p>

      <button
        style={styles.nextButton}
        onClick={(e) => {
          e.stopPropagation();
          onNextLevel();
        }}
        onMouseEnter={(e) => {
          (e.target as HTMLElement).style.transform = 'scale(1.1)';
        }}
        onMouseLeave={(e) => {
          (e.target as HTMLElement).style.transform = 'scale(1)';
        }}
      >
        Next Level ➡️
      </button>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: '40px',
    gap: '15px',
    zIndex: 10,
    pointerEvents: 'auto',
    cursor: 'pointer',
  },
  title: {
    fontSize: 'clamp(30px, 6vw, 48px)',
    fontWeight: 'bold',
    color: '#FFD700',
    textShadow: '3px 3px 0 rgba(0,0,0,0.4)',
    margin: 0,
    fontFamily: 'Arial Rounded MT Bold, Arial, sans-serif',
  },
  tapPrompt: {
    fontSize: 'clamp(18px, 3vw, 28px)',
    color: '#FFFFFF',
    textShadow: '2px 2px 0 rgba(0,0,0,0.4)',
    margin: 0,
    animation: 'pulse 1.5s ease-in-out infinite',
  },
  coins: {
    fontSize: 'clamp(16px, 2.5vw, 22px)',
    color: '#FFFFFF',
    textShadow: '1px 1px 0 rgba(0,0,0,0.4)',
    margin: 0,
  },
  nextButton: {
    marginTop: '20px',
    fontSize: 'clamp(24px, 4vw, 36px)',
    fontWeight: 'bold',
    padding: '18px 50px',
    borderRadius: '18px',
    border: '4px solid #228B22',
    backgroundColor: '#32CD32',
    color: '#FFFFFF',
    textShadow: '2px 2px 0 rgba(0,0,0,0.3)',
    cursor: 'pointer',
    transition: 'transform 0.15s ease',
    boxShadow: '0 6px 0 #228B22, 0 10px 20px rgba(0,0,0,0.3)',
    minWidth: '200px',
    minHeight: '80px',
    pointerEvents: 'auto',
  },
};
