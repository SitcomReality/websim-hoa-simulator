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
    { className: 'content-block', style: { marginTop: '10px' } },
    React.createElement(
      'div',
      { className: 'content-block-header' },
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
        }, '📝'),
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
          { style: { marginBottom: '15px' } },
          React.createElement(
            'label',
            { 
              htmlFor: 'suggestion', 
              style: { 
                display: 'block', 
                marginBottom: '8px',
                color: 'var(--primary-color)',
                fontWeight: '500'
              } 
            },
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
              required: true,
              style: { resize: 'vertical', minHeight: '80px' }
            }
          )
        ),
        React.createElement(
          'div',
          { 
            style: { 
              marginBottom: '15px', 
              display: 'flex', 
              alignItems: 'center',
              padding: '8px',
              backgroundColor: 'var(--secondary-color)',
              borderRadius: '5px'
            } 
          },
          React.createElement(
            'label',
            { 
              htmlFor: 'influenceAmount', 
              style: { 
                marginRight: '10px',
                color: 'var(--primary-color)',
                fontWeight: '500',
                flex: 1
              } 
            },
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
          { 
            style: { 
              marginBottom: '15px',
              padding: '8px',
              backgroundColor: 'var(--secondary-color)',
              borderRadius: '5px'
            } 
          },
          React.createElement(
            'label',
            { 
              style: { 
                display: 'flex', 
                alignItems: 'center',
                cursor: 'pointer'
              } 
            },
            React.createElement('input', {
              type: 'checkbox',
              checked: isAnonymous,
              onChange: (e) => setIsAnonymous(e.target.checked),
              style: { marginRight: '10px' }
            }),
            React.createElement(
              'span',
              { style: { color: 'var(--primary-color)', fontWeight: '500' } },
              'Submit Anonymously'
            )
          )
        ),
        React.createElement(
          'div',
          { style: { display: 'flex', flexDirection: 'column', gap: '10px' } },
          React.createElement(
            'button',
            {
              type: 'submit',
              className: 'btn',
              style: { backgroundColor: 'var(--accent-color)' },
              disabled: gameState.playerInfluence < influenceAmount
            },
            'Submit Suggestion'
          ),
          React.createElement(
            'div',
            { 
              style: { 
                fontSize: '0.85rem', 
                padding: '8px', 
                backgroundColor: 'rgba(52, 152, 219, 0.1)', 
                borderRadius: '5px',
                display: 'flex',
                alignItems: 'center'
              } 
            },
            React.createElement('span', { style: { marginRight: '5px' } }, '✨'),
            `Available Influence: ${gameState.playerInfluence}`
          )
        )
      )
    )
  );
};

export default SuggestionBox;