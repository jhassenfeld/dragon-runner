import React from 'react';

interface TitleScreenProps {
  onPlay: () => void;
  lifetimeCoins: number;
  highestLevel: number;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({ onPlay, lifetimeCoins, highestLevel }) => {
  return (
    <div style={styles.container}>
      <div style={styles.titleContainer}>
        <h1 style={styles.title}>🐉 Dragon Runner</h1>
        <p style={styles.subtitle}>Fly, collect coins, and dodge disasters!</p>
      </div>

      <button
        style={styles.playButton}
        onClick={onPlay}
        onMouseEnter={(e) => {
          (e.target as HTMLElement).style.transform = 'scale(1.1)';
        }}
        onMouseLeave={(e) => {
          (e.target as HTMLElement).style.transform = 'scale(1)';
        }}
      >
        ▶ PLAY
      </button>

      {highestLevel > 1 && (
        <div style={styles.stats}>
          <p style={styles.statText}>🏆 Highest Level: {highestLevel}</p>
          <p style={styles.statText}>🪙 Total Coins: {lifetimeCoins}</p>
        </div>
      )}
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
    gap: '30px',
    zIndex: 10,
    pointerEvents: 'auto',
  },
  titleContainer: {
    textAlign: 'center',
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
    fontSize: 'clamp(16px, 3vw, 24px)',
    color: '#FFFFFF',
    textShadow: '2px 2px 0 rgba(0,0,0,0.4)',
    marginTop: '10px',
  },
  playButton: {
    fontSize: 'clamp(28px, 5vw, 42px)',
    fontWeight: 'bold',
    padding: '20px 60px',
    borderRadius: '20px',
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
  stats: {
    textAlign: 'center',
    marginTop: '10px',
  },
  statText: {
    fontSize: 'clamp(14px, 2.5vw, 20px)',
    color: '#FFFFFF',
    textShadow: '1px 1px 0 rgba(0,0,0,0.4)',
    margin: '4px 0',
  },
};
