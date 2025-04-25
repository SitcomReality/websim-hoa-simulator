// No React import needed - use global React
// Destructure necessary hooks from global React
const { useState } = React;
import { useGameState } from '../../../core/GameStateProvider.js';

const DebateControls = () => {
  const { gameState, supportArgument } = useGameState();
  const [influenceAmount, setInfluenceAmount] = useState(1);
  const { playerInfluence, currentDebate } = gameState;
  
  const handleSupport = () => {
    if (!currentDebate.currentSpeaker) return;
    supportArgument(currentDebate.currentSpeaker, influenceAmount);
  };
  
  return React.createElement(
    'div',
    { className: "debate-controls", style: { marginTop: '15px', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '5px' } },
    React.createElement('h4', null, 'Influence the Debate'),
    React.createElement(
      'div',
      { style: { display: 'flex', alignItems: 'center', marginTop: '10px' } },
      React.createElement(
        'label',
        { htmlFor: "influenceAmount", style: { marginRight: '10px' } },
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
          style: { width: '60px', marginRight: '10px' },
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
      { style: { fontSize: '0.8rem', marginTop: '5px' } },
      `Available Influence: ${playerInfluence}`
    )
  );
};

export default DebateControls;