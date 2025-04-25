import React from 'react';
import { useGameState } from '../../core/GameStateProvider.js';

const Header = () => {
  const { gameState } = useGameState();
  const { currentDay, currentPhase, playerCredibility, playerInfluence } = gameState;

  return React.createElement(
    'header',
    { className: 'header' },
    React.createElement(
      'div',
      { className: 'flex', style: { justifyContent: 'space-between' } },
      React.createElement('h1', null, 'HOA Simulator'),
      React.createElement(
        'div',
        { className: 'flex' },
        React.createElement(
          'div',
          { style: { marginRight: '20px' } },
          React.createElement('strong', null, 'Day:'),
          ' ',
          currentDay
        ),
        React.createElement(
          'div',
          { style: { marginRight: '20px' } },
          React.createElement('strong', null, 'Phase:'),
          ' ',
          currentPhase
        ),
        React.createElement(
          'div',
          { style: { marginRight: '20px' } },
          React.createElement('strong', null, 'Credibility:'),
          ' ',
          playerCredibility
        ),
        React.createElement(
          'div',
          null,
          React.createElement('strong', null, 'Influence:'),
          ' ',
          playerInfluence
        )
      )
    )
  );
};

export default Header;

