import { useGameState } from '../../core/GameStateProvider.js';

const Header = () => {
  const { gameState } = useGameState();
  const { currentDay, currentPhase, playerCredibility, playerInfluence } = gameState;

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
        { className: 'flex', style: { gap: '20px' } },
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
        )
      )
    )
  );
};

export default Header;

