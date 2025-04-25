// No React import needed - use global React
const { useState } = React; // Use React.useState
import { useGameState } from '../../../core/GameStateProvider.js';
import HomeownerGoals from './HomeownerGoals.js';
import { useTheme } from '../../App.js'; // For dark mode detection

const HomeownerCard = ({ homeowner }) => {
  const [showDetails, setShowDetails] = useState(false); // Use React.useState
  const theme = useTheme ? useTheme() : { dark: false };

  // Common palette for improved dark mode contrast
  const detailsBtnBg = showDetails
    ? 'var(--primary-color)'
    : (theme.dark ? 'var(--secondary-color)' : 'var(--secondary-color)');
  const detailsBtnColor = showDetails
    ? 'white'
    : (theme.dark ? 'var(--accent-color)' : 'var(--primary-color)');
  const detailsBtnBorder = theme.dark ? '1px solid var(--accent-color)' : '1px solid var(--primary-color)';

  return React.createElement(
    'div',
    { className: "homeowner-card" },
    React.createElement(
      'div',
      { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
      React.createElement(
        'div',
        null,
        React.createElement('strong', {
          className: 'homeowner-name'
        }, homeowner.name),
        React.createElement('div', { style: { display: 'flex', alignItems: 'center', marginTop: '5px' } },
          React.createElement('span', { className: 'equity-label' }, 'Equity:'),
          React.createElement('span', { className: 'equity-badge' }, homeowner.equity)
        )
      ),
      React.createElement(
        'button',
        {
          onClick: () => setShowDetails(!showDetails),
          className: "btn",
          style: {
            padding: '3px 12px',
            fontSize: '0.82rem',
            backgroundColor: detailsBtnBg,
            color: detailsBtnColor,
            border: detailsBtnBorder,
            fontWeight: 600,
            letterSpacing: '0.02em',
            transition: 'background 0.16s, color 0.16s, border 0.14s'
          }
        },
        showDetails ? 'Hide' : 'Details'
      )
    ),
    showDetails && React.createElement(
      'div',
      { className: 'homeowner-details' },
      React.createElement(HomeownerGoals, { homeowner: homeowner }),
      React.createElement(
        'div',
        { style: { marginTop: '10px' } },
        React.createElement('div', { className: 'special-abilities-title' }, 'Special Abilities:'),
        React.createElement(
          'div',
          { style: { display: 'flex', flexDirection: 'column', gap: '5px' } },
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