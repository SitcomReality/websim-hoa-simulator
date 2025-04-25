import { useGameState } from '../../../core/GameStateProvider.js';
import DebateMessage from './DebateMessage.js';
import DebateControls from './DebateControls.js';

const DebatePanel = ({ debateMessages, currentSpeaker }) => {
  const { gameState } = useGameState();
  const currentHomeowner = gameState.homeowners.find(h => h.id === currentSpeaker);

  return React.createElement(
    'div',
    { className: "debate-panel content-block" },
    React.createElement(
      'div',
      { className: "content-block-header" },
      React.createElement(
        'div',
        { className: "debate-header-title" },
        React.createElement('span', { className: "debate-icon" }, '💬'),
        'HOA Debate'
      ),
      currentSpeaker && React.createElement(
        'div',
        { className: "current-speaker-badge" },
        '🎙️ ',
        React.createElement('span', { className: "current-speaker-name" }, 
          `${currentHomeowner?.name || 'Unknown'} speaking`
        )
      )
    ),
    React.createElement(
      'div',
      { className: "content-block-body" },
      React.createElement(
        'div',
        { className: "debate-messages" },
        debateMessages.length === 0
          ? React.createElement(
              'div', 
              { className: "debate-empty-state" },
              React.createElement('div', { className: "debate-empty-icon" }, '🎙️'),
              React.createElement('p', { className: "debate-empty-text" }, 'The debate is about to begin...'),
              React.createElement('p', { className: "debate-empty-subtext" }, 
                'Homeowners will share their views on recent property changes.'
              )
            )
          : debateMessages.map((message, index) =>
              React.createElement(DebateMessage, {
                key: index,
                message: message,
                homeowner: gameState.homeowners.find(h => h.id === message.homeownerId)
              })
            )
      ),
      React.createElement(DebateControls, null)
    )
  );
};

export default DebatePanel;

