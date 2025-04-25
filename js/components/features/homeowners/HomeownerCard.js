// No React import needed - use global React
const { useState } = React;
import { useGameState } from '../../../core/GameStateProvider.js';
import HomeownerGoals from './HomeownerGoals.js';

const HomeownerCard = ({ homeowner }) => {
  const [showDetails, setShowDetails] = useState(false);
  
  return React.createElement(
    'div', 
    { className: "homeowner-card", style: { marginBottom: '10px', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' } },
    React.createElement(
      'div', 
      { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
      React.createElement(
        'div',
        null,
        React.createElement('strong', null, homeowner.name),
        React.createElement('div', null, `Equity: ${homeowner.equity}`)
      ),
      React.createElement(
        'button',
        { 
          onClick: () => setShowDetails(!showDetails),
          className: "btn",
          style: { padding: '3px 8px', fontSize: '0.8rem' }
        },
        showDetails ? 'Hide Details' : 'Show Details'
      )
    ),
    showDetails && React.createElement(
      'div',
      { style: { marginTop: '10px' } },
      React.createElement(HomeownerGoals, { homeowner: homeowner }),
      React.createElement(
        'div',
        { style: { marginTop: '10px' } },
        React.createElement('strong', null, 'Special Abilities:'),
        React.createElement(
          'ul',
          { style: { paddingLeft: '20px' } },
          homeowner.specialAbilities.map((ability, index) => 
            React.createElement(
              'li', 
              { key: index },
              `${ability.name}: ${ability.description}`
            )
          )
        )
      )
    )
  );
};

export default HomeownerCard;