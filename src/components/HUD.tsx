import React from 'react';

interface HUDProps {
  level: number;
  coins: number;
}

export const HUD: React.FC<HUDProps> = ({ level, coins }) => {
  return (
    <div style={styles.container}>
      <div style={styles.badge}>
        <span style={styles.label}>Level {level}</span>
      </div>
      <div style={styles.badge}>
        <span style={styles.label}>🪙 {coins}</span>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    position: 'absolute',
    top: '10px',
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    gap: '20px',
    zIndex: 10,
    pointerEvents: 'none',
  },
  badge: {
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    borderRadius: '12px',
    padding: '6px 18px',
  },
  label: {
    fontSize: 'clamp(18px, 3vw, 26px)',
    fontWeight: 'bold',
    color: '#FFFFFF',
    fontFamily: 'Arial, sans-serif',
    textShadow: '1px 1px 0 rgba(0,0,0,0.5)',
  },
};
