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
      { className: 'header-container' },
      React.createElement(
        'div',
        { className: 'header-title-section' },
        React.createElement('h1', null, '🏡 HOA Simulator'),
        React.createElement('div', { className: 'version-badge' }, 'v1.0')
      ),
      React.createElement(
        'div',
        { className: 'header-metrics-section' },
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

