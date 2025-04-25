// No React import needed - use global React
// Keep useState import from React
const { useState } = React;
import { useGameState } from '../../../core/GameStateProvider.js';

const SuggestionBox = () => {
  const { submitSuggestion } = useGameState();
  const [suggestion, setSuggestion] = useState('');
  const [influenceAmount, setInfluenceAmount] = useState(1);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const { gameState } = useGameState();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!suggestion.trim()) return;

    submitSuggestion({
      content: suggestion,
      influenceAmount,
      isAnonymous
    });

    // Reset form
    setSuggestion('');
    setInfluenceAmount(1);
    setIsAnonymous(false);
  };

  // Changed outer div class from 'card' to 'content-block'
  // Changed header div class from 'card-header' to 'content-block-header'
  // Changed body div class from 'card-body' to 'content-block-body'
  return React.createElement(
    'div',
    { className: 'content-block', style: { marginTop: '10px' } },
    React.createElement(
      'div',
      { className: 'content-block-header' },
      'Suggestion Box'
    ),
    React.createElement(
      'div',
      { className: 'content-block-body' },
      React.createElement(
        'form',
        { onSubmit: handleSubmit },
        React.createElement(
          'div',
          { style: { marginBottom: '10px' } },
          React.createElement(
            'label',
            { htmlFor: 'suggestion', style: { display: 'block', marginBottom: '5px' } },
            'Your Suggestion:'
          ),
          React.createElement(
            'textarea',
            {
              id: 'suggestion',
              value: suggestion,
              onChange: (e) => setSuggestion(e.target.value),
              className: 'input',
              rows: 3,
              placeholder: 'Enter your suggestion or grievance...',
              required: true
            }
          )
        ),
        React.createElement(
          'div',
          { style: { marginBottom: '10px', display: 'flex', alignItems: 'center' } },
          React.createElement(
            'label',
            { htmlFor: 'influenceAmount', style: { marginRight: '10px' } },
            'Influence Amount:'
          ),
          React.createElement(
            'input',
            {
              type: 'number',
              id: 'influenceAmount',
              min: 1,
              max: gameState.playerInfluence,
              value: influenceAmount,
              onChange: (e) => setInfluenceAmount(parseInt(e.target.value, 10)),
              style: { width: '60px' },
              className: 'input'
            }
          )
        ),
        React.createElement(
          'div',
          { style: { marginBottom: '10px' } },
          React.createElement(
            'label',
            { style: { display: 'flex', alignItems: 'center' } },
            React.createElement('input', {
              type: 'checkbox',
              checked: isAnonymous,
              onChange: (e) => setIsAnonymous(e.target.checked),
              style: { marginRight: '5px' }
            }),
            'Submit Anonymously'
          )
        ),
        React.createElement(
          'button',
          {
            type: 'submit',
            className: 'btn',
            disabled: gameState.playerInfluence < influenceAmount
          },
          'Submit Suggestion'
        ),
        React.createElement(
          'div',
          { style: { fontSize: '0.8rem', marginTop: '5px' } },
          `Available Influence: ${gameState.playerInfluence}`
        )
      )
    )
  );
};

export default SuggestionBox;