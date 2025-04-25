import React from 'react';
import { useGameState } from '../../core/GameStateProvider.js';
import StreetView from '../features/street/StreetView.js';
import DebatePanel from '../features/debate/DebatePanel.js';
import VotingPanel from '../features/voting/VotingPanel.js';
import TurnPanel from '../features/turn/TurnPanel.js';

const MainContent = () => {
  const { gameState } = useGameState();
  const { currentPhase } = gameState;

  return (
    <main className="main-content">
      <StreetView houses={gameState.homeowners.map(h => h.house)} />
      
      {currentPhase === 'DEBATE' && (
        <DebatePanel 
          debateMessages={gameState.currentDebate.messages} 
          currentSpeaker={gameState.currentDebate.currentSpeaker} 
        />
      )}
      
      {currentPhase === 'VOTING' && (
        <VotingPanel 
          votingOptions={gameState.currentVoting.options}
          votesReceived={gameState.currentVoting.votes}
        />
      )}
      
      {currentPhase === 'CUSTOMIZATION' && (
        <TurnPanel 
          currentHomeowner={gameState.currentTurn.homeowner}
          turnNumber={gameState.currentTurn.number}
          totalTurns={gameState.homeowners.length}
        />
      )}
    </main>
  );
};

export default MainContent;

