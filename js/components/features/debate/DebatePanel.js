import { useGameState } from '../../../core/GameStateProvider.js';
import DebateMessage from './DebateMessage.js';
import DebateControls from './DebateControls.js';

const DebatePanel = ({ debateMessages, currentSpeaker }) => {
  const { gameState } = useGameState();

  // Changed outer div class from 'debate-panel card' to 'debate-panel content-block'
  // Changed header div class from 'card-header' to 'content-block-header'
  // Changed body div class from 'card-body' to 'content-block-body'
  return React.createElement(
    'div',
    { className: "debate-panel content-block" },
    React.createElement(
      'div',
      { className: "content-block-header" },
      'HOA Debate'
    ),
    React.createElement(
      'div',
      { className: "content-block-body" },
      React.createElement(
        'div',
        { className: "debate-messages" },
        debateMessages.length === 0
          ? React.createElement('p', null, 'The debate is about to begin...')
          : debateMessages.map((message, index) =>
              React.createElement(DebateMessage, {
                key: index,
                message: message,
                homeowner: gameState.homeowners.find(h => h.id === message.homeownerId)
              })
            )
      ),
      currentSpeaker && React.createElement(
        'div',
        { className: "debate-current-speaker" },
        React.createElement(
          'p',
          null,
          React.createElement('strong', null, 'Current Speaker:'),
          ` ${gameState.homeowners.find(h => h.id === currentSpeaker).name}`
        )
      ),
      React.createElement(DebateControls, null)
    )
  );
};

export default DebatePanel;

