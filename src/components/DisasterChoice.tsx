import React from 'react';
import type { DisasterAnswer } from '../game/entities/Disaster';

interface DisasterChoiceProps {
  onChoice: (choice: DisasterAnswer) => void;
}

export const DisasterChoice: React.FC<DisasterChoiceProps> = ({ onChoice }) => {
  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Oh no! What should the dragon do?</h2>
      <div style={styles.buttonRow}>
        <button
          style={{ ...styles.button, ...styles.buttonThrough }}
          onClick={() => onChoice('through')}
        >
          Go THROUGH it
        </button>
        <button
          style={{ ...styles.button, ...styles.buttonOver }}
          onClick={() => onChoice('over')}
        >
          Go OVER it
        </button>
        <button
          style={{ ...styles.button, ...styles.buttonUnder }}
          onClick={() => onChoice('under')}
        >
          Go UNDER it
        </button>
      </div>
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
    zIndex: 20,
    pointerEvents: 'auto',
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  title: {
    fontSize: 'clamp(22px, 4vw, 36px)',
    fontWeight: 'bold',
    color: '#FFFFFF',
    textShadow: '2px 2px 0 rgba(0,0,0,0.5)',
    textAlign: 'center',
    fontFamily: 'Arial Rounded MT Bold, Arial, sans-serif',
    margin: 0,
  },
  buttonRow: {
    display: 'flex',
    flexDirection: 'row',
    gap: '20px',
    flexWrap: 'wrap',
    justifyContent: 'center',
    padding: '0 20px',
  },
  button: {
    fontSize: 'clamp(20px, 4vw, 32px)',
    fontWeight: 'bold',
    padding: '20px 30px',
    borderRadius: '16px',
    border: '4px solid',
    color: '#FFFFFF',
    textShadow: '2px 2px 0 rgba(0,0,0,0.3)',
    cursor: 'pointer',
    transition: 'transform 0.15s ease',
    minWidth: '180px',
    minHeight: '80px',
    fontFamily: 'Arial, sans-serif',
  },
  buttonThrough: {
    backgroundColor: '#FF6347',
    borderColor: '#CC4F39',
    boxShadow: '0 6px 0 #CC4F39, 0 10px 20px rgba(0,0,0,0.3)',
  },
  buttonOver: {
    backgroundColor: '#4169E1',
    borderColor: '#3457B2',
    boxShadow: '0 6px 0 #3457B2, 0 10px 20px rgba(0,0,0,0.3)',
  },
  buttonUnder: {
    backgroundColor: '#FF8C00',
    borderColor: '#CC7000',
    boxShadow: '0 6px 0 #CC7000, 0 10px 20px rgba(0,0,0,0.3)',
  },
};
