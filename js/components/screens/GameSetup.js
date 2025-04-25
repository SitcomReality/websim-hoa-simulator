// No React import needed - use global React
// Destructure necessary hooks from global React
const { useState } = React;
import { useGameState } from '../../core/GameStateProvider.js';

const GameSetup = () => {
  const { startGame } = useGameState();
  const [numberOfHomes, setNumberOfHomes] = useState(7);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await startGame(numberOfHomes);
    } catch (error) {
      console.error('Failed to start game:', error);
      alert('Failed to start game. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return React.createElement(
    'div',
    {
      style: {
        maxWidth: '500px',
        margin: '100px auto',
        padding: '2rem',
        background: 'white',
        borderRadius: '5px',
        boxShadow: 'var(--shadow)'
      }
    },
    React.createElement(
      'h1',
      { style: { marginBottom: '1rem', textAlign: 'center' } },
      'HOA Simulator Setup'
    ),
    React.createElement(
      'p',
      { style: { marginBottom: '2rem' } },
      'Welcome to HOA Simulator! Get ready to witness and influence the politics and drama of a homeowner\'s association. Configure your neighborhood below.'
    ),
    React.createElement(
      'form',
      { onSubmit: handleSubmit },
      React.createElement(
        'div',
        { style: { marginBottom: '1.5rem' } },
        React.createElement(
          'label',
          { htmlFor: 'numberOfHomes', style: { display: 'block', marginBottom: '0.5rem' } },
          'Number of Homes (5-9):'
        ),
        React.createElement('input', {
          type: 'number',
          id: 'numberOfHomes',
          min: 5,
          max: 9,
          value: numberOfHomes,
          onChange: (e) => setNumberOfHomes(parseInt(e.target.value, 10)),
          className: 'input',
          required: true
        })
      ),
      React.createElement(
        'button',
        {
          type: 'submit',
          className: 'btn',
          style: { width: '100%' },
          disabled: loading
        },
        loading ? 'Creating Neighborhood...' : 'Start Game'
      )
    )
  );
};

export default GameSetup;