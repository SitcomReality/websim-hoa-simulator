import { useGameState } from '../../core/GameStateProvider.js';
import { useTheme } from '../App.js';

const Header = () => {
  const { gameState } = useGameState();
  const { currentDay, currentPhase, playerCredibility, playerInfluence } = gameState;
  const theme = useTheme ? useTheme() : { dark: false, setDark: () =>{} };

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
          { style: { display: 'flex', alignItems: 'center' } },
          React.createElement('div', { 
            style: { 
              width: '28px', 
              height: '28px', 
              background: 'rgba(255,255,255,0.2)', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              marginRight: '8px',
              fontSize: '0.8rem'
            } 
          }, '📅'),
          React.createElement(
            'div',
            null,
            React.createElement('div', { style: { fontSize: '0.75rem', opacity: '0.8' } }, 'Day'),
            React.createElement('div', { style: { fontWeight: 'bold' } }, currentDay)
          )
        ),
        React.createElement(
          'div',
          { style: { display: 'flex', alignItems: 'center' } },
          React.createElement('div', { 
            style: { 
              width: '28px', 
              height: '28px', 
              background: 'rgba(255,255,255,0.2)', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              marginRight: '8px',
              fontSize: '0.8rem'
            } 
          }, '⏱️'),
          React.createElement(
            'div',
            null,
            React.createElement('div', { style: { fontSize: '0.75rem', opacity: '0.8' } }, 'Phase'),
            React.createElement('div', { style: { fontWeight: 'bold' } }, currentPhase)
          )
        ),
        React.createElement(
          'div',
          { style: { display: 'flex', alignItems: 'center' } },
          React.createElement('div', { 
            style: { 
              width: '28px', 
              height: '28px', 
              background: 'rgba(255,255,255,0.2)', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              marginRight: '8px',
              fontSize: '0.8rem'
            } 
          }, '👍'),
          React.createElement(
            'div',
            null,
            React.createElement('div', { style: { fontSize: '0.75rem', opacity: '0.8' } }, 'Credibility'),
            React.createElement('div', { style: { fontWeight: 'bold' } }, playerCredibility)
          )
        ),
        React.createElement(
          'div',
          { style: { display: 'flex', alignItems: 'center' } },
          React.createElement('div', { 
            style: { 
              width: '28px', 
              height: '28px', 
              background: 'rgba(255,255,255,0.2)', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              marginRight: '8px',
              fontSize: '0.8rem'
            } 
          }, '✨'),
          React.createElement(
            'div',
            null,
            React.createElement('div', { style: { fontSize: '0.75rem', opacity: '0.8' } }, 'Influence'),
            React.createElement('div', { style: { fontWeight: 'bold' } }, playerInfluence)
          )
        ),
        // Dark mode toggle switch
        React.createElement(
          'div',
          { style: { marginLeft: '18px', display: 'flex', alignItems: 'center' } },
          React.createElement(
            'label',
            { 
              htmlFor: "darkmode-toggle", 
              style: { 
                cursor: 'pointer', 
                display: 'flex', 
                alignItems: 'center',
                background: theme.dark ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.2)',
                borderRadius: '15px',
                padding: '3px 8px'
              } 
            },
            React.createElement('span', { style: { marginRight: '6px', fontSize: '1.1em' } }, theme.dark ? '🌙' : '☀️'),
            React.createElement('input', {
              id: "darkmode-toggle",
              type: "checkbox",
              checked: theme.dark,
              onChange: e => theme.setDark(e.target.checked),
              style: { accentColor: '#f4a261', width: 18, height: 18, marginRight: 2 }
            }),
            React.createElement('span', { style: { fontSize: '0.85em', marginLeft: '7px', color: theme.dark ? '#fff5b7' : '#222', fontWeight: 500 } }, 'Dark Mode')
          )
        )
      )
    )
  );
};

export default Header;

