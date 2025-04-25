import React from 'react';
import { useGameState } from '../../../core/GameStateProvider.js';
import HomeownerGoals from '../homeowners/HomeownerGoals.js';
import HomeownerHouseCustomization from './HomeownerHouseCustomization.js';

const TurnPanel = ({ currentHomeowner, turnNumber, totalTurns }) => {
  const { gameState } = useGameState();
  
  if (!currentHomeowner) {
    return (
      <div className="card">
        <div className="card-header">House Customization</div>
        <div className="card-body">
          <p>Waiting for the next homeowner to take their turn...</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="card">
      <div className="card-header">House Customization - Turn {turnNumber} of {totalTurns}</div>
      <div className="card-body">
        <h3>{currentHomeowner.name}'s Turn</h3>
        <p>This homeowner is now customizing their property according to their goals.</p>
        
        <div style={{ marginTop: '15px' }}>
          <h4>Homeowner Goals:</h4>
          <HomeownerGoals homeowner={currentHomeowner} />
        </div>
        
        <div style={{ marginTop: '15px' }}>
          <h4>Customization Preview:</h4>
          <HomeownerHouseCustomization homeowner={currentHomeowner} />
        </div>
      </div>
    </div>
  );
};

export default TurnPanel;

