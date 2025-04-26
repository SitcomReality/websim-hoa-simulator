// No React import needed - use global React
import { useGameState } from '../../../core/GameStateProvider.js';
import HomeownerGoals from './HomeownerGoals.js';
import { useTheme } from '../../App.js'; // For dark mode detection

const HomeownerCard = ({ homeowner }) => {
  const theme = useTheme ? useTheme() : { dark: false };

  return React.createElement(
    'div',
    { className: "homeowner-card" },
    React.createElement(
      'div',
      { className: 'homeowner-card-header' },
      React.createElement('strong', {
        className: 'homeowner-name'
      }, homeowner.name),
      React.createElement('div', { className: 'equity-container' },
        React.createElement('span', { className: 'equity-label' }, 'Equity:'),
        React.createElement('span', { className: 'equity-badge' }, homeowner.equity)
      )
    ),
    React.createElement(
      'div',
      { className: 'homeowner-details' },
      React.createElement(HomeownerGoals, { homeowner: homeowner }),
      React.createElement(
        'div',
        { className: 'special-abilities-section' },
        React.createElement('div', { className: 'special-abilities-title' }, 'Special Abilities:'),
        React.createElement(
          'div',
          { className: 'special-abilities-list' },
          homeowner.specialAbilities.map((ability, index) =>
            React.createElement(
              'div',
              {
                key: index,
                className: 'special-ability'
              },
              React.createElement('div', { className: 'special-ability-name' }, ability.name),
              React.createElement('div', { className: 'special-ability-description' }, ability.description)
            )
          )
        )
      )
    )
  );
};

export default HomeownerCard;

