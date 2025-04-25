// No React import needed - use global React
const { useState } = React; // Use React.useState
import { useGameState } from '../../../core/GameStateProvider.js';
import HomeownerGoals from './HomeownerGoals.js';

const HomeownerCard = ({ homeowner }) => {
  const [showDetails, setShowDetails] = useState(false); // Use React.useState

  return React.createElement(
    'div',
    { className: "homeowner-card" },
    React.createElement(
      'div',
      { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
      React.createElement(
        'div',
        null,
        React.createElement('strong', { style: { fontSize: '1.1rem', color: 'var(--primary-color)' } }, homeowner.name),
        React.createElement('div', { style: { display: 'flex', alignItems: 'center', marginTop: '5px' } },
          React.createElement('span', { style: { marginRight: '5px', fontSize: '0.9rem', color: '#666' } }, 'Equity:'),
          React.createElement('span', {
            style: {
              backgroundColor: 'var(--accent-color)',
              color: 'white',
              padding: '0.2rem 0.5rem',
              borderRadius: '10px',
              fontSize: '0.8rem',
              fontWeight: 'bold'
            }
          }, homeowner.equity)
        )
      ),
      React.createElement(
        'button',
        {
          onClick: () => setShowDetails(!showDetails),
          className: "btn",
          style: {
            padding: '3px 8px',
            fontSize: '0.7rem',
            backgroundColor: showDetails ? 'var(--primary-color)' : 'var(--secondary-color)',
            color: showDetails ? 'white' : 'var(--primary-color)',
            border: '1px solid var(--primary-color)'
          }
        },
        showDetails ? 'Hide' : 'Details'
      )
    ),
    showDetails && React.createElement(
      'div',
      { style: { marginTop: '10px', borderTop: '1px solid var(--border-color)', paddingTop: '10px' } },
      React.createElement(HomeownerGoals, { homeowner: homeowner }),
      React.createElement(
        'div',
        { style: { marginTop: '10px' } },
        React.createElement('div', {
          style: {
            fontSize: '0.9rem',
            fontWeight: 'bold',
            marginBottom: '5px',
            color: 'var(--primary-color)'
          }
        }, 'Special Abilities:'),
        React.createElement(
          'div',
          { style: { display: 'flex', flexDirection: 'column', gap: '5px' } },
          homeowner.specialAbilities.map((ability, index) =>
            React.createElement(
              'div',
              {
                key: index,
                style: {
                  backgroundColor: 'var(--secondary-color)',
                  padding: '5px 10px',
                  borderRadius: '5px',
                  fontSize: '0.85rem',
                  borderLeft: '3px solid var(--accent-color)'
                }
              },
              React.createElement('div', { style: { fontWeight: 'bold' } }, ability.name),
              React.createElement('div', { style: { fontSize: '0.8rem' } }, ability.description)
            )
          )
        )
      )
    )
  );
};

export default HomeownerCard;


