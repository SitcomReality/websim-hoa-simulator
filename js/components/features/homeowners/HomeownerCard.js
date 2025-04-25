import React, { useState } from 'react';
import { useGameState } from '../../../core/GameStateProvider.js';
import HomeownerGoals from './HomeownerGoals.js';

const HomeownerCard = ({ homeowner }) => {
  const [showDetails, setShowDetails] = useState(false);
  
  return (
    <div className="homeowner-card" style={{ marginBottom: '10px', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <strong>{homeowner.name}</strong>
          <div>Equity: {homeowner.equity}</div>
        </div>
        <button 
          onClick={() => setShowDetails(!showDetails)}
          className="btn"
          style={{ padding: '3px 8px', fontSize: '0.8rem' }}
        >
          {showDetails ? 'Hide Details' : 'Show Details'}
        </button>
      </div>
      
      {showDetails && (
        <div style={{ marginTop: '10px' }}>
          <HomeownerGoals homeowner={homeowner} />
          
          <div style={{ marginTop: '10px' }}>
            <strong>Special Abilities:</strong>
            <ul style={{ paddingLeft: '20px' }}>
              {homeowner.specialAbilities.map((ability, index) => (
                <li key={index}>{ability.name}: {ability.description}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomeownerCard;

