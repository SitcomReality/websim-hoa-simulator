// Renamed from MainContent.js to better reflect its purpose as a full-width game content section
import { useGameState } from '../../core/GameStateProvider.js';
import DebatePanel from '../features/debate/DebatePanel.js';
import VotingPanel from '../features/voting/VotingPanel.js';
import TurnPanel from '../features/turn/TurnPanel.js';

const GameContent = () => {
  const { gameState } = useGameState();
  const { currentPhase, homeowners, currentDebate, currentVoting, currentTurn } = gameState;

  const children = [];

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

  return React.createElement('div', { className: 'game-content-section' }, ...children);
};

export default GameContent;