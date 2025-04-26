// No React import needed - use global React
// Destructure necessary hooks from global React
const { useState } = React; 
import { useGameState } from '../../../core/GameStateProvider.js';

const DebateControls = () => {
  const { gameState, supportArgument, nextSpeaker } = useGameState();
  const [influenceAmount, setInfluenceAmount] = useState(1); 
  const { playerInfluence, currentDebate } = gameState;

  const handleSupport = () => {
    if (!currentDebate.currentSpeaker) return;
    supportArgument(currentDebate.currentSpeaker, influenceAmount);
  };

  return React.createElement(
    'div',
    { className: "debate-controls" },
    React.createElement('h4', null, 'Influence the Debate'),
    React.createElement(
      'div',
      { className: "debate-controls-row" },
      React.createElement(
        'label',
        { htmlFor: "influenceAmount" },
        'Influence Amount:'
      ),
      React.createElement(
        'input',
        {
          type: "number",
          id: "influenceAmount",
          min: "1",
          max: playerInfluence,
          value: influenceAmount,
          onChange: (e) => setInfluenceAmount(parseInt(e.target.value, 10)),
          className: "input"
        }
      ),
      React.createElement(
        'button',
        {
          className: "btn",
          onClick: handleSupport,
          disabled: !currentDebate.currentSpeaker || playerInfluence < influenceAmount
        },
        'Support Current Speaker'
      )
    ),
    React.createElement(
      'div',
      { className: "debate-influence-available" },
      `Available Influence: ${playerInfluence}`
    ),
    // Add a next speaker button for testing
    React.createElement(
      'div',
      { className: "debate-controls-row", style: { marginTop: '15px' } },
      React.createElement(
        'button',
        {
          className: "btn btn-primary",
          onClick: nextSpeaker,
          style: { 
            backgroundColor: 'var(--accent-color)',
            width: '100%', 
            padding: '10px',
            marginTop: '10px'
          }
        },
        '⏭️ Next Speaker (DEV)'
      )
    )
  );
};

export default DebateControls;