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
        borderRadius: '15px',
        boxShadow: 'var(--shadow)',
        position: 'relative',
        zIndex: 10
      }
    },
    React.createElement(
      'div', 
      { 
        style: { 
          position: 'absolute', 
          top: '-50px', 
          left: '50%', 
          transform: 'translateX(-50%)',
          background: 'var(--primary-color)',
          color: 'white',
          width: '100px',
          height: '100px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '50%',
          fontSize: '40px',
          boxShadow: 'var(--shadow)',
          border: '5px solid white'
        } 
      },
      '🏡'
    ),
    React.createElement(
      'h1',
      { style: { marginBottom: '1rem', textAlign: 'center', marginTop: '30px', color: 'var(--primary-color)' } },
      'HOA Simulator'
    ),
    React.createElement(
      'p',
      { style: { marginBottom: '2rem', textAlign: 'center', color: '#666' } },
      'Welcome to suburbia! Get ready to witness and influence the politics and drama of a homeowner\'s association. Configure your neighborhood below.'
    ),
    React.createElement(
      'form',
      { onSubmit: handleSubmit },
      React.createElement(
        'div',
        { style: { marginBottom: '1.5rem' } },
        React.createElement(
          'label',
          { 
            htmlFor: 'numberOfHomes', 
            style: { 
              display: 'block', 
              marginBottom: '0.8rem', 
              fontWeight: 'bold',
              color: 'var(--primary-color)'
            } 
          },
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
          required: true,
          style: { fontSize: '1.1rem', padding: '0.8rem' }
        })
      ),
      React.createElement(
        'button',
        {
          type: 'submit',
          className: 'btn',
          style: { 
            width: '100%', 
            padding: '1rem', 
            fontSize: '1rem',
            backgroundColor: 'var(--accent-color)',
            marginTop: '1rem'
          },
          disabled: loading
        },
        loading ? 'Creating Neighborhood...' : 'Start Game'
      )
    ),
    // Add clouds for a thematic touch
    React.createElement(
      'div',
      { style: { position: 'absolute', top: '-80px', left: '-40px', fontSize: '40px', opacity: '0.6' } },
      '☁️'
    ),
    React.createElement(
      'div',
      { style: { position: 'absolute', top: '-40px', right: '-30px', fontSize: '30px', opacity: '0.5' } },
      '☁️'
    )
  );
};

export default GameSetup;