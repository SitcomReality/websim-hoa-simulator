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

  return React.createElement(
    'div',
    { className: 'content-block suggestion-box' },
    React.createElement(
      'div',
      { className: 'content-block-header' },
      React.createElement(
        'div',
        { className: 'suggestion-header-title' },
        React.createElement('span', { className: 'suggestion-icon' }, '📝'),
        'Suggestion Box'
      )
    ),
    React.createElement(
      'div',
      { className: 'content-block-body' },
      React.createElement(
        'form',
        { onSubmit: handleSubmit },
        React.createElement(
          'div',
          { className: 'suggestion-form-group' },
          React.createElement(
            'label',
            { htmlFor: 'suggestion', className: 'suggestion-label' },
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
          { className: 'suggestion-influence-group' },
          React.createElement(
            'label',
            { htmlFor: 'influenceAmount', className: 'suggestion-label' },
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
              className: 'input influence-input'
            }
          )
        ),
        React.createElement(
          'div',
          { className: 'suggestion-anonymous-group' },
          React.createElement(
            'label',
            { className: 'anonymous-label' },
            React.createElement('input', {
              type: 'checkbox',
              checked: isAnonymous,
              onChange: (e) => setIsAnonymous(e.target.checked),
              className: 'anonymous-checkbox'
            }),
            React.createElement(
              'span',
              { className: 'anonymous-text' },
              'Submit Anonymously'
            )
          )
        ),
        React.createElement(
          'div',
          { className: 'suggestion-actions' },
          React.createElement(
            'button',
            {
              type: 'submit',
              className: 'btn suggestion-submit',
              disabled: gameState.playerInfluence < influenceAmount
            },
            'Submit Suggestion'
          ),
          React.createElement(
            'div',
            { className: 'influence-available' },
            React.createElement('span', { className: 'influence-icon' }, '✨'),
            `Available Influence: ${gameState.playerInfluence}`
          )
        )
      )
    )
  );
};

export default SuggestionBox;