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
    { className: 'voting-controls' },
    React.createElement('h4', null, 'Influence Votes'),
    React.createElement(
      'div',
      { className: 'voting-control-group' },
      React.createElement(
        'div',
        { className: 'voting-control-group' },
        React.createElement(
          'label',
          { htmlFor: 'homeowner' },
          'Select Homeowner:'
        ),
        React.createElement(
          'select',
          {
            id: 'homeowner',
            value: selectedHomeowner,
            onChange: e => setSelectedHomeowner(e.target.value),
            className: 'input'
          },
          React.createElement('option', { value: '' }, '-- Select Homeowner --'),
          ...homeownerOptions
        )
      ),
      React.createElement(
        'div',
        { className: 'voting-control-group' },
        React.createElement(
          'label',
          { htmlFor: 'option' },
          'Select Option:'
        ),
        React.createElement(
          'select',
          {
            id: 'option',
            value: selectedOption,
            onChange: e => setSelectedOption(e.target.value),
            className: 'input'
          },
          React.createElement('option', { value: '' }, '-- Select Option --'),
          ...voteOptions
        )
      ),
      React.createElement(
        'div',
        { className: 'voting-influence-row' },
        React.createElement('label', { htmlFor: 'influenceAmount' }, 'Influence Amount:'),
        React.createElement('input', {
          type: 'number',
          id: 'influenceAmount',
          min: 1,
          max: gameState.playerInfluence,
          value: influenceAmount,
          onChange: e => setInfluenceAmount(parseInt(e.target.value, 10)),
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
        { className: 'voting-influence-available' },
        `Available Influence: ${gameState.playerInfluence}`
      )
    )
  );
};

export default VotingControls;