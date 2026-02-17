import { useState, useCallback, useRef } from 'react';
import { GameCanvas } from './components/GameCanvas';
import { TitleScreen } from './components/TitleScreen';
import { HUD } from './components/HUD';
import { DisasterChoice } from './components/DisasterChoice';
import { RetryOverlay } from './components/RetryOverlay';
import { InterludeScreen } from './components/InterludeScreen';
import { GameOverScreen } from './components/GameOverScreen';
import { GameLoop } from './game/GameLoop';
import type { GamePhase } from './game/GameLoop';
import type { DisasterAnswer } from './game/entities/Disaster';
import { TOTAL_LEVELS } from './config/levels';
import { useGameState } from './hooks/useGameState';

function App() {
  const [phase, setPhase] = useState<GamePhase>('title');
  const [coinCount, setCoinCount] = useState(0);
  const [currentLevel, setCurrentLevel] = useState(1);
  const [failReady, setFailReady] = useState(false);
  const gameLoopRef = useRef<GameLoop | null>(null);
  const { state, updateHighestLevel, addCoins } = useGameState();

  const handleGameLoop = useCallback((gl: GameLoop) => {
    gameLoopRef.current = gl;
  }, []);

  const handlePhaseChange = useCallback((newPhase: GamePhase) => {
    setPhase(newPhase);
    setFailReady(false);

    // Poll for fail ready
    if (newPhase === 'fail') {
      const interval = setInterval(() => {
        if (gameLoopRef.current?.isFailReady()) {
          setFailReady(true);
          clearInterval(interval);
        }
      }, 100);
    }
  }, []);

  const handleCoinCollected = useCallback((count: number) => {
    setCoinCount(count);
  }, []);

  const handleLevelChange = useCallback(
    (level: number) => {
      setCurrentLevel(level);
      updateHighestLevel(level);
    },
    [updateHighestLevel]
  );

  const handlePlay = useCallback(() => {
    gameLoopRef.current?.startGame();
  }, []);

  const handleDisasterChoice = useCallback(
    (choice: DisasterAnswer) => {
      const gl = gameLoopRef.current;
      if (!gl) return;

      // Track coins before potential retry
      const coins = gl.getCoinCount();
      addCoins(coins);

      gl.handleDisasterChoice(choice);
    },
    [addCoins]
  );

  const handleRetry = useCallback(() => {
    gameLoopRef.current?.retryLevel();
  }, []);

  const handleNextLevel = useCallback(() => {
    if (currentLevel >= TOTAL_LEVELS) {
      gameLoopRef.current?.setPhase('gameover');
    } else {
      gameLoopRef.current?.nextLevel();
    }
  }, [currentLevel]);

  const handlePlayAgain = useCallback(() => {
    gameLoopRef.current?.startGame();
  }, []);

  return (
    <div style={styles.wrapper}>
      <div style={styles.gameContainer}>
        <GameCanvas
          onGameLoop={handleGameLoop}
          onPhaseChange={handlePhaseChange}
          onCoinCollected={handleCoinCollected}
          onLevelChange={handleLevelChange}
        />

        {/* UI Overlays */}
        {phase === 'title' && (
          <TitleScreen
            onPlay={handlePlay}
            lifetimeCoins={state.lifetimeCoins}
            highestLevel={state.highestLevel}
          />
        )}

        {(phase === 'gameplay' || phase === 'disaster' || phase === 'success' || phase === 'fail') && (
          <HUD level={currentLevel} coins={coinCount} />
        )}

        {phase === 'disaster' && <DisasterChoice onChoice={handleDisasterChoice} />}

        {phase === 'fail' && <RetryOverlay onRetry={handleRetry} visible={failReady} />}

        {phase === 'interlude' && (
          <InterludeScreen
            gameLoop={gameLoopRef.current}
            level={currentLevel}
            totalCoins={gameLoopRef.current?.getTotalCoins() ?? 0}
            onNextLevel={handleNextLevel}
          />
        )}

        {phase === 'gameover' && (
          <GameOverScreen
            totalCoins={gameLoopRef.current?.getTotalCoins() ?? 0}
            onPlayAgain={handlePlayAgain}
          />
        )}
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    width: '100vw',
    height: '100vh',
    backgroundColor: '#1a1a2e',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    margin: 0,
    padding: 0,
  },
  gameContainer: {
    position: 'relative',
    width: '100%',
    height: '100%',
    maxWidth: '1024px',
    maxHeight: '768px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
};

export default App;
