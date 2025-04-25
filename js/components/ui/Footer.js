import React from 'react';
import { useGameState } from '../../core/GameStateProvider.js';

const Footer = () => {
  const { gameState, advancePhase } = useGameState();
  const { currentPhase, isPlayerTurn } = gameState;

  const getButtonText = () => {
    switch (currentPhase) {
      case 'CUSTOMIZATION':
        return 'Advance to Debate';
      case 'DEBATE':
        return 'Advance to Voting';
      case 'VOTING':
        return 'Finalize Votes & End Day';
      default:
        return 'Next Phase';
    }
  };

  return React.createElement(
    'footer',
    { className: 'footer' },
    React.createElement(
      'div',
      { className: 'flex', style: { justifyContent: 'space-between', alignItems: 'center' } },
      React.createElement(
        'div',
        null,
        React.createElement('small', null, 'HOA Simulator v1.0')
      ),
      React.createElement(
        'div',
        null,
        React.createElement(
          'button',
          {
            className: 'btn',
            onClick: advancePhase,
            disabled: isPlayerTurn
          },
          getButtonText()
        )
      )
    )
  );
};

export default Footer;

