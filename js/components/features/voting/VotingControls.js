import React, { useState } from 'react';
import { useGameState } from '../../../core/GameStateProvider.js';

const VotingControls = () => {
  const { gameState, influenceVote } = useGameState();
  const [selectedOption, setSelectedOption] = useState('');
  const [selectedHomeowner, setSelectedHomeowner] = useState('');
  const [influenceAmount, setInfluenceAmount] = useState(1);
  
  const handleInfluence = () => {
    if (!selectedOption || !selectedHomeowner) return;
    influenceVote(selectedHomeowner, selectedOption, influenceAmount);
  };
  
  return (
    <div className="voting-controls" style={{ marginTop: '15px', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '5px' }}>
      <h4>Influence Votes</h4>
      <div style={{ marginTop: '10px' }}>
        <div style={{ marginBottom: '10px' }}>
          <label htmlFor="homeowner" style={{ display: 'block', marginBottom: '5px' }}>
            Select Homeowner:
          </label>
          <select 
            id="homeowner"
            value={selectedHomeowner}
            onChange={(e) => setSelectedHomeowner(e.target.value)}
            className="input"
          >
            <option value="">-- Select Homeowner --</option>
            {gameState.homeowners.map((homeowner) => (
              <option key={homeowner.id} value={homeowner.id}>
                {homeowner.name}
              </option>
            ))}
          </select>
        </div>
        
        <div style={{ marginBottom: '10px' }}>
          <label htmlFor="option" style={{ display: 'block', marginBottom: '5px' }}>
            Select Option:
          </label>
          <select 
            id="option"
            value={selectedOption}
            onChange={(e) => setSelectedOption(e.target.value)}
            className="input"
          >
            <option value="">-- Select Option --</option>
            {gameState.currentVoting.options.map((option) => (
              <option key={option.id} value={option.id}>
                {option.text}
              </option>
            ))}
          </select>
        </div>
        
        <div style={{ marginBottom: '10px', display: 'flex', alignItems: 'center' }}>
          <label htmlFor="influenceAmount" style={{ marginRight: '10px' }}>
            Influence Amount:
          </label>
          <input
            type="number"
            id="influenceAmount"
            min="1"
            max={gameState.playerInfluence}
            value={influenceAmount}
            onChange={(e) => setInfluenceAmount(parseInt(e.target.value, 10))}
            style={{ width: '60px' }}
            className="input"
          />
        </div>
        
        <button 
          className="btn"
          onClick={handleInfluence}
          disabled={!selectedOption || !selectedHomeowner || gameState.playerInfluence < influenceAmount}
        >
          Influence Vote
        </button>
        
        <div style={{ fontSize: '0.8rem', marginTop: '5px' }}>
          Available Influence: {gameState.playerInfluence}
        </div>
      </div>
    </div>
  );
};

export default VotingControls;

