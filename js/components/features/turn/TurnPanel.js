import { useGameState } from '../../../core/GameStateProvider.js';
import HomeownerGoals from '../homeowners/HomeownerGoals.js';
import HomeownerHouseCustomization from './HomeownerHouseCustomization.js';

const TurnPanel = ({ currentHomeowner, turnNumber, totalTurns }) => {
  const { gameState } = useGameState();

  if (!currentHomeowner) {
    return React.createElement(
      'div',
      { className: "content-block" },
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
          }, '🏠'),
          'House Customization'
        )
      ),
      React.createElement(
        'div',
        { className: "content-block-body" },
        React.createElement(
          'div',
          {
            style: {
              padding: '2rem 1rem',
              textAlign: 'center',
              backgroundColor: 'var(--secondary-color)', // Will be overridden by CSS for dark mode
              borderRadius: '8px'
            }
          },
          React.createElement('div', { style: { fontSize: '2rem', marginBottom: '1rem' } }, '⏳'),
          React.createElement('p', null, 'Waiting for the next homeowner to take their turn...'),
          React.createElement('p', { style: { fontSize: '0.9rem', color: '#666', marginTop: '0.5rem' } }, // CSS will handle dark mode color
            'Homeowners take turns customizing their properties.'
          )
        )
      )
    );
  }

  return React.createElement(
    'div',
    { className: "content-block" },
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
        }, '🏠'),
        'House Customization'
      ),
      React.createElement(
        'div',
        {
          style: {
            fontSize: '0.8rem',
            backgroundColor: 'var(--primary-color)',
            color: 'white',
            padding: '3px 8px',
            borderRadius: '10px'
          }
        },
        `Turn ${turnNumber} of ${totalTurns}`
      )
    ),
    React.createElement(
      'div',
      { className: "content-block-body" },
      React.createElement(
        'div',
        {
          style: {
            display: 'flex',
            alignItems: 'center',
            backgroundColor: 'var(--secondary-color)', // Will be overridden by CSS for dark mode
            padding: '0.8rem',
            borderRadius: '8px',
            marginBottom: '1rem'
          }
        },
        React.createElement('div', {
          style: {
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            backgroundColor: 'var(--accent-color)',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: '12px',
            fontSize: '1.2rem'
          }
        }, '👤'),
        React.createElement(
          'div',
          null,
          React.createElement('div', { style: { fontWeight: 'bold', fontSize: '1.1rem' } },
            `${currentHomeowner.name}'s Turn`
          ),
          React.createElement('div', { style: { fontSize: '0.85rem', color: '#666' } }, // CSS will handle dark mode color
            'This homeowner is customizing their property according to their goals.'
          )
        )
      ),

      React.createElement(
        'div',
        { style: { marginBottom: '1.5rem' } },
        React.createElement('h4', {
          style: {
            fontSize: '0.9rem',
            marginBottom: '8px',
            color: 'var(--primary-color)', // Will be overridden by CSS for dark mode
            display: 'flex',
            alignItems: 'center'
          }
        },
          React.createElement('span', { style: { marginRight: '5px' } }, '🎯'),
          'Homeowner Goals:'
        ),
        React.createElement(HomeownerGoals, { homeowner: currentHomeowner })
      ),

      React.createElement(
        'div',
        { style: { marginTop: '15px' } },
        React.createElement('h4', {
          style: {
            fontSize: '0.9rem',
            marginBottom: '8px',
            color: 'var(--primary-color)', // Will be overridden by CSS for dark mode
            display: 'flex',
            alignItems: 'center'
          }
        },
          React.createElement('span', { style: { marginRight: '5px' } }, '🔨'),
          'Customization Preview:'
        ),
        React.createElement(HomeownerHouseCustomization, { homeowner: currentHomeowner })
      )
    )
  );
};

export default TurnPanel;

