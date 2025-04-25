import React, { useState } from 'react';
import { useGameState } from '../../../core/GameStateProvider.js';

const SuggestionBox = () => {
  const { submitSuggestion } = useGameState();
  const [suggestion, setSuggestion] = useState('');
  const [influenceAmount, setInfluenceAmount] = useState(1);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const { gameState } = useGameState();
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!suggestion.trim()) return;
    
    submitSuggestion({
      content: suggestion,
      influenceAmount,
      isAnonymous
    });
    
    // Reset form
    setSuggestion('');
    setInfluenceAmount(1);
    setIsAnonymous(false);
  };
  
  return (
    <div className="card" style={{ marginTop: '10px' }}>
      <div className="card-header">Suggestion Box</div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '10px' }}>
            <label htmlFor="suggestion" style={{ display: 'block', marginBottom: '5px' }}>
              Your Suggestion:
            </label>
            <textarea
              id="suggestion"
              value={suggestion}
              onChange={(e) => setSuggestion(e.target.value)}
              className="input"
              rows="3"
              placeholder="Enter your suggestion or grievance..."
              required
            ></textarea>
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
          
          <div style={{ marginBottom: '10px' }}>
            <label style={{ display: 'flex', alignItems: 'center' }}>
              <input
                type="checkbox"
                checked={isAnonymous}
                onChange={(e) => setIsAnonymous(e.target.checked)}
                style={{ marginRight: '5px' }}
              />
              Submit Anonymously
            </label>
          </div>
          
          <button 
            type="submit" 
            className="btn"
            disabled={gameState.playerInfluence < influenceAmount}
          >
            Submit Suggestion
          </button>
          
          <div style={{ fontSize: '0.8rem', marginTop: '5px' }}>
            Available Influence: {gameState.playerInfluence}
          </div>
        </form>
      </div>
    </div>
  );
};

export default SuggestionBox;

