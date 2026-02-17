import React from 'react';

interface GameOverScreenProps {
  totalCoins: number;
  onPlayAgain: () => void;
}

export const GameOverScreen: React.FC<GameOverScreenProps> = ({ totalCoins, onPlayAgain }) => {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🏆 You Win! 🏆</h1>
      <p style={styles.subtitle}>Amazing job, Dragon Master!</p>
      <p style={styles.coins}>🪙 Total coins collected: {totalCoins}</p>

      <button
        style={styles.button}
        onClick={onPlayAgain}
        onMouseEnter={(e) => {
          (e.target as HTMLElement).style.transform = 'scale(1.1)';
        }}
        onMouseLeave={(e) => {
          (e.target as HTMLElement).style.transform = 'scale(1)';
        }}
      >
        🔁 Play Again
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
    justifyContent: 'center',
    gap: '20px',
    zIndex: 10,
    pointerEvents: 'auto',
  },
  title: {
    fontSize: 'clamp(40px, 8vw, 72px)',
    fontWeight: 'bold',
    color: '#FFD700',
    textShadow: '3px 3px 0 #B8860B, 6px 6px 0 rgba(0,0,0,0.3)',
    margin: 0,
    fontFamily: 'Arial Rounded MT Bold, Arial, sans-serif',
  },
  subtitle: {
    fontSize: 'clamp(20px, 4vw, 32px)',
    color: '#FFFFFF',
    textShadow: '2px 2px 0 rgba(0,0,0,0.4)',
    margin: 0,
  },
  coins: {
    fontSize: 'clamp(18px, 3vw, 26px)',
    color: '#FFD700',
    textShadow: '2px 2px 0 rgba(0,0,0,0.4)',
    margin: 0,
  },
  button: {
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
  },
};
