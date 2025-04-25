// No React import needed - use global React
// Destructure necessary hooks from global React
const { useState } = React; 
import { useGameState } from '../../../core/GameStateProvider.js';

const VotingControls = () => {
  const { gameState, influenceVote } = useGameState();
  const [selectedOption, setSelectedOption] = useState('');
  const [selectedHomeowner, setSelectedHomeowner] = useState('');
  const [influenceAmount, setInfluenceAmount] = useState(1);

  const handleInfluence = () => {
    if (!selectedOption || !selectedHomeowner) return;
    influenceVote(selectedHomeowner, selectedOption, influenceAmount);
  };

  const homeownerOptions = gameState.homeowners.map(h =>
    React.createElement('option', { key: h.id, value: h.id }, h.name)
  );

  const voteOptions = gameState.currentVoting.options.map(o =>
    React.createElement('option', { key: o.id, value: o.id }, o.text)
  );

  return React.createElement(
    'div',
    {
      className: 'voting-controls',
      style: { marginTop: '15px', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '5px' } // CSS handles dark mode bg
    },
    React.createElement('h4', null, 'Influence Votes'), // CSS handles dark mode text
    React.createElement(
      'div',
      { style: { marginTop: '10px' } },
      React.createElement(
        'div',
        { style: { marginBottom: '10px' } },
        React.createElement(
          'label',
          { htmlFor: 'homeowner', style: { display: 'block', marginBottom: '5px' } }, // CSS handles dark mode text
          'Select Homeowner:'
        ),
        React.createElement(
          'select',
          {
            id: 'homeowner',
            value: selectedHomeowner,
            onChange: e => setSelectedHomeowner(e.target.value),
            className: 'input' // CSS handles dark mode select
          },
          React.createElement('option', { value: '' }, '-- Select Homeowner --'),
          ...homeownerOptions
        )
      ),
      React.createElement(
        'div',
        { style: { marginBottom: '10px' } },
        React.createElement(
          'label',
          { htmlFor: 'option', style: { display: 'block', marginBottom: '5px' } }, // CSS handles dark mode text
          'Select Option:'
        ),
        React.createElement(
          'select',
          {
            id: 'option',
            value: selectedOption,
            onChange: e => setSelectedOption(e.target.value),
            className: 'input' // CSS handles dark mode select
          },
          React.createElement('option', { value: '' }, '-- Select Option --'),
          ...voteOptions
        )
      ),
      React.createElement(
        'div',
        { style: { marginBottom: '10px', display: 'flex', alignItems: 'center' } },
        React.createElement('label', { htmlFor: 'influenceAmount', style: { marginRight: '10px' } }, 'Influence Amount:'), // CSS handles dark mode text
        React.createElement('input', {
          type: 'number',
          id: 'influenceAmount',
          min: 1,
          max: gameState.playerInfluence,
          value: influenceAmount,
          onChange: e => setInfluenceAmount(parseInt(e.target.value, 10)),
          style: { width: '60px' },
          className: 'input'
        })
      ),
      React.createElement(
        'button',
        {
          className: 'btn',
          onClick: handleInfluence,
          disabled: !selectedOption || !selectedHomeowner || gameState.playerInfluence < influenceAmount
        },
        'Influence Vote'
      ),
      React.createElement(
        'div',
        { style: { fontSize: '0.8rem', marginTop: '5px' } },
        `Available Influence: ${gameState.playerInfluence}`
      )
    )
  );
};

export default VotingControls;