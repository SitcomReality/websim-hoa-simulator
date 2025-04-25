import React from 'react';
import { useGameState } from '../../core/GameStateProvider.js';

const Footer = () => {
  const { gameState, advancePhase } = useGameState();
  const { currentPhase, isPlayerTurn } = gameState;

  const getButtonText = () => {
    switch (currentPhase) {
      case 'CUSTOMIZATION':
        return 'Advance to Debate';
      case 'DEBATE':
        return 'Advance to Voting';
      case 'VOTING':
        return 'Finalize Votes & End Day';
      default:
        return 'Next Phase';
    }
  };

  return (
    <footer className="footer">
      <div className="flex" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <small>HOA Simulator v1.0</small>
        </div>
        <div>
          <button 
            className="btn"
            onClick={advancePhase}
            disabled={isPlayerTurn}
          >
            {getButtonText()}
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

