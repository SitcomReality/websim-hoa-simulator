import { useGameState } from '../../core/GameStateProvider.js';

const Footer = () => {
  const { gameState, advancePhase } = useGameState();
  const { currentPhase, isPlayerTurn } = gameState; // isPlayerTurn might be relevant later

  const getButtonText = () => {
    switch (currentPhase) {
      // CUSTOMIZATION phase transition is now automatic via advanceToNextTurn
      case 'DEBATE':
        return 'Advance to Voting';
      case 'VOTING':
        return 'Finalize Votes & End Day';
      default:
        // Should not happen in normal gameplay, but provide a fallback
        return `Next Phase (${currentPhase})`;
    }
  };

  // Disable button during CUSTOMIZATION phase as it's automatic
  const isButtonDisabled = currentPhase === 'CUSTOMIZATION';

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
            // Disable the button during the CUSTOMIZATION phase
            disabled: isButtonDisabled
          },
          getButtonText()
        )
      )
    )
  );
};

export default Footer;