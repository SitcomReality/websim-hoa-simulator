import { useGameState } from '../../core/GameStateProvider.js';
import { useTheme } from '../App.js'; // This should work because useTheme is exported from App.js

const Header = () => {
  const { gameState } = useGameState();
  const { currentDay, currentPhase, playerCredibility, playerInfluence } = gameState;
  const theme = useTheme(); // Call useTheme directly

  return React.createElement(
    'header',
    { className: 'header' },
    React.createElement(
      'div',
      { className: 'flex', style: { justifyContent: 'space-between', alignItems: 'center' } },
      React.createElement(
        'div',
        { style: { display: 'flex', alignItems: 'center' } },
        React.createElement('h1', null, '🏡 HOA Simulator'),
        React.createElement('div', {
          style: {
            marginLeft: '15px',
            padding: '3px 8px',
            background: 'rgba(255,255,255,0.2)',
            borderRadius: '15px',
            fontSize: '0.75rem'
          }
        }, 'v1.0')
      ),
      React.createElement(
        'div',
        { className: 'flex', style: { gap: '20px', alignItems: 'center' } },
        React.createElement(
          'div',
          { className: 'header-metric' },
          React.createElement('div', { className: 'header-metric-icon' }, '📅'),
          React.createElement(
            'div',
            null,
            React.createElement('div', { className: 'header-metric-label' }, 'Day'),
            React.createElement('div', { className: 'header-metric-value' }, currentDay)
          )
        ),
        React.createElement(
          'div',
          { className: 'header-metric' },
          React.createElement('div', { className: 'header-metric-icon' }, '⏱️'),
          React.createElement(
            'div',
            null,
            React.createElement('div', { className: 'header-metric-label' }, 'Phase'),
            React.createElement('div', { className: 'header-metric-value' }, currentPhase)
          )
        ),
        React.createElement(
          'div',
          { className: 'header-metric' },
          React.createElement('div', { className: 'header-metric-icon' }, '👍'),
          React.createElement(
            'div',
            null,
            React.createElement('div', { className: 'header-metric-label' }, 'Credibility'),
            React.createElement('div', { className: 'header-metric-value' }, playerCredibility)
          )
        ),
        React.createElement(
          'div',
          { className: 'header-metric' },
          React.createElement('div', { className: 'header-metric-icon' }, '✨'),
          React.createElement(
            'div',
            null,
            React.createElement('div', { className: 'header-metric-label' }, 'Influence'),
            React.createElement('div', { className: 'header-metric-value' }, playerInfluence)
          )
        ),
        // Dark mode toggle switch
        React.createElement(
          'div',
          { className: 'dark-mode-toggle' },
          React.createElement(
            'label',
            {
              htmlFor: "darkmode-toggle",
              className: theme.dark ? 'dark-mode dark-mode-label' : 'light-mode dark-mode-label'
            },
            React.createElement('span', { className: 'dark-mode-icon' }, theme.dark ? '🌙' : '☀️'),
            React.createElement('input', {
              id: "darkmode-toggle",
              type: "checkbox",
              checked: theme.dark,
              onChange: e => theme.setDark(e.target.checked),
              className: 'dark-mode-checkbox'
            }),
            React.createElement('span', { className: 'dark-mode-text' }, 'Dark Mode')
          )
        )
      )
    )
  );
};

export default Header;