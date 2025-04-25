import React from 'react';
import { useGameState } from '../../core/GameStateProvider.js';
import StreetView from '../features/street/StreetView.js';
import DebatePanel from '../features/debate/DebatePanel.js';
import VotingPanel from '../features/voting/VotingPanel.js';
import TurnPanel from '../features/turn/TurnPanel.js';

const MainContent = () => {
  const { gameState } = useGameState();
  const { currentPhase, homeowners, currentDebate, currentVoting, currentTurn } = gameState;

  const children = [
    React.createElement(StreetView, { houses: homeowners.map(h => h.house), key: 'street' })
  ];

  if (currentPhase === 'DEBATE') {
    children.push(
      React.createElement(DebatePanel, {
        debateMessages: currentDebate.messages,
        currentSpeaker: currentDebate.currentSpeaker,
        key: 'debate'
      })
    );
  } else if (currentPhase === 'VOTING') {
    children.push(
      React.createElement(VotingPanel, {
        votingOptions: currentVoting.options,
        votesReceived: currentVoting.votes,
        key: 'voting'
      })
    );
  } else if (currentPhase === 'CUSTOMIZATION') {
    children.push(
      React.createElement(TurnPanel, {
        currentHomeowner: currentTurn.homeowner,
        turnNumber: currentTurn.number,
        totalTurns: homeowners.length,
        key: 'turn'
      })
    );
  }

  return React.createElement('main', { className: 'main-content' }, ...children);
};

export default MainContent;

