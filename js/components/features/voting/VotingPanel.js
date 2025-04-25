import React from 'react';
import { useGameState } from '../../../core/GameStateProvider.js';
import VotingOption from './VotingOption.js';
import VotingControls from './VotingControls.js';

const VotingPanel = ({ votingOptions, votesReceived }) => {
  const { gameState } = useGameState();
  
  return (
    <div className="card">
      <div className="card-header">HOA Voting</div>
      <div className="card-body">
        {votingOptions.length === 0 ? (
          <p>Waiting for voting options to be generated...</p>
        ) : (
          <>
            <h3>{gameState.currentVoting.topic}</h3>
            <div className="voting-options">
              {votingOptions.map((option, index) => (
                <VotingOption 
                  key={index}
                  option={option}
                  votes={votesReceived.filter(v => v.optionId === option.id)}
                  homeowners={gameState.homeowners}
                />
              ))}
            </div>
            <VotingControls />
          </>
        )}
      </div>
    </div>
  );
};

export default VotingPanel;

