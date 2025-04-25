import React from 'react';
import { useGameState } from '../../core/GameStateProvider.js';

const Header = () => {
  const { gameState } = useGameState();
  const { currentDay, currentPhase, playerCredibility, playerInfluence } = gameState;

  return (
    <header className="header">
      <div className="flex" style={{ justifyContent: 'space-between' }}>
        <h1>HOA Simulator</h1>
        <div className="flex">
          <div style={{ marginRight: '20px' }}>
            <strong>Day:</strong> {currentDay}
          </div>
          <div style={{ marginRight: '20px' }}>
            <strong>Phase:</strong> {currentPhase}
          </div>
          <div style={{ marginRight: '20px' }}>
            <strong>Credibility:</strong> {playerCredibility}
          </div>
          <div>
            <strong>Influence:</strong> {playerInfluence}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

