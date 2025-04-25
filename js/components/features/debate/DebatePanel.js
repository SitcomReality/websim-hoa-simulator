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
        { style: { display: 'flex', alignItems: 'center' } },
        React.createElement('span', { 
          style: { 
            marginRight: '8px',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.1rem'
          } 
        }, '💬'),
        'HOA Debate'
      ),
      currentSpeaker && React.createElement(
        'div',
        { 
          style: { 
            fontSize: '0.8rem', 
            backgroundColor: 'var(--accent-color)', 
            color: 'white',
            padding: '3px 8px',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center'
          } 
        },
        '🎙️ ',
        React.createElement('span', { style: { marginLeft: '3px' } }, 
          `${currentHomeowner?.name || 'Unknown'} speaking`
        )
      )
    ),
    React.createElement(
      'div',
      { className: "content-block-body" },
      React.createElement(
        'div',
        { className: "debate-messages", style: { maxHeight: '400px', overflowY: 'auto' } },
        debateMessages.length === 0
          ? React.createElement(
              'div', 
              { 
                style: { 
                  padding: '2rem 1rem', 
                  textAlign: 'center', 
                  backgroundColor: 'var(--secondary-color)', 
                  borderRadius: '8px' 
                } 
              },
              React.createElement('div', { style: { fontSize: '2rem', marginBottom: '1rem' } }, '🎙️'),
              React.createElement('p', null, 'The debate is about to begin...'),
              React.createElement('p', { style: { fontSize: '0.9rem', color: '#666', marginTop: '0.5rem' } }, 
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

