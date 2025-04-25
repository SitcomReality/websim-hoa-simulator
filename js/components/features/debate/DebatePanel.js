import React from 'react';
import { useGameState } from '../../../core/GameStateProvider.js';
import DebateMessage from './DebateMessage.js';
import DebateControls from './DebateControls.js';

const DebatePanel = ({ debateMessages, currentSpeaker }) => {
  const { gameState } = useGameState();
  
  return (
    <div className="debate-panel card">
      <div className="card-header">HOA Debate</div>
      <div className="card-body">
        <div className="debate-messages">
          {debateMessages.length === 0 ? (
            <p>The debate is about to begin...</p>
          ) : (
            debateMessages.map((message, index) => (
              <DebateMessage 
                key={index}
                message={message}
                homeowner={gameState.homeowners.find(h => h.id === message.homeownerId)}
              />
            ))
          )}
        </div>
        
        {currentSpeaker && (
          <div className="debate-current-speaker">
            <p><strong>Current Speaker:</strong> {gameState.homeowners.find(h => h.id === currentSpeaker).name}</p>
          </div>
        )}
        
        <DebateControls />
      </div>
    </div>
  );
};

export default DebatePanel;

