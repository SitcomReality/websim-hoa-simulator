// No React import needed - use global React
const { useState } = React; // Use React.useState
import { useGameState } from '../../../core/GameStateProvider.js';
import HomeownerGoals from './HomeownerGoals.js';
import { useTheme } from '../../App.js'; // For dark mode detection

const HomeownerCard = ({ homeowner }) => {
  const [showDetails, setShowDetails] = useState(false); // Use React.useState
  const theme = useTheme ? useTheme() : { dark: false };

  // Common palette for improved dark mode contrast
  const strongColor = theme.dark ? 'var(--accent-color)' : 'var(--primary-color)';
  const equityLabelColor = theme.dark ? 'rgba(233,231,239,0.8)' : '#666';
  const equityBadgeBg = theme.dark ? 'var(--accent-color)' : 'var(--accent-color)';
  const equityBadgeColor = theme.dark ? '#312' : 'white';
  const detailsBtnBg = showDetails
    ? 'var(--primary-color)'
    : (theme.dark ? 'var(--secondary-color)' : 'var(--secondary-color)');
  const detailsBtnColor = showDetails
    ? 'white'
    : (theme.dark ? 'var(--accent-color)' : 'var(--primary-color)');
  const detailsBtnBorder = theme.dark ? '1px solid var(--accent-color)' : '1px solid var(--primary-color)';
  const cardBg = theme.dark ? '#232843' : 'white';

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
          style: {
            fontSize: '1.1rem',
            color: strongColor,
            letterSpacing: '0.02em'
          }
        }, homeowner.name),
        React.createElement('div', { style: { display: 'flex', alignItems: 'center', marginTop: '5px' } },
          React.createElement('span', {
            style: {
              marginRight: '5px',
              fontSize: '0.9rem',
              color: equityLabelColor
            }
          }, 'Equity:'),
          React.createElement('span', {
            style: {
              backgroundColor: equityBadgeBg,
              color: equityBadgeColor,
              padding: '0.2rem 0.6rem',
              borderRadius: '10px',
              fontSize: '0.85rem',
              fontWeight: 'bold',
              boxShadow: theme.dark ? '0 1px 4px 0 #18182088' : 'none',
              letterSpacing: '0.03em'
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
            color: strongColor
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
                  backgroundColor: theme.dark ? '#283347' : 'var(--secondary-color)',
                  padding: '5px 10px',
                  borderRadius: '5px',
                  fontSize: '0.85rem',
                  borderLeft: `3px solid var(--accent-color)`,
                  color: theme.dark ? 'var(--text-color)' : 'inherit'
                }
              },
              React.createElement('div', { style: { fontWeight: 'bold', color: strongColor } }, ability.name),
              React.createElement('div', { style: { fontSize: '0.8rem' } }, ability.description)
            )
          )
        )
      )
    )
  );
};

export default HomeownerCard;

