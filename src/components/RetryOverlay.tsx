import React from 'react';

interface RetryOverlayProps {
  onRetry: () => void;
  visible: boolean;
}

export const RetryOverlay: React.FC<RetryOverlayProps> = ({ onRetry, visible }) => {
  if (!visible) return null;

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Oops!</h2>
      <p style={styles.subtitle}>The dragon got knocked out!</p>
      <button
        style={styles.button}
        onClick={onRetry}
        onMouseEnter={(e) => {
          (e.target as HTMLElement).style.transform = 'scale(1.1)';
        }}
        onMouseLeave={(e) => {
          (e.target as HTMLElement).style.transform = 'scale(1)';
        }}
      >
        🔄 Try Again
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
    zIndex: 20,
    pointerEvents: 'auto',
  },
  title: {
    fontSize: 'clamp(36px, 7vw, 56px)',
    fontWeight: 'bold',
    color: '#FF6347',
    textShadow: '3px 3px 0 rgba(0,0,0,0.4)',
    margin: 0,
    fontFamily: 'Arial Rounded MT Bold, Arial, sans-serif',
  },
  subtitle: {
    fontSize: 'clamp(18px, 3vw, 26px)',
    color: '#FFFFFF',
    textShadow: '2px 2px 0 rgba(0,0,0,0.4)',
    margin: 0,
  },
  button: {
    fontSize: 'clamp(24px, 4vw, 36px)',
    fontWeight: 'bold',
    padding: '18px 50px',
    borderRadius: '18px',
    border: '4px solid #CC7000',
    backgroundColor: '#FF8C00',
    color: '#FFFFFF',
    textShadow: '2px 2px 0 rgba(0,0,0,0.3)',
    cursor: 'pointer',
    transition: 'transform 0.15s ease',
    boxShadow: '0 6px 0 #CC7000, 0 10px 20px rgba(0,0,0,0.3)',
    minWidth: '200px',
    minHeight: '80px',
  },
};
