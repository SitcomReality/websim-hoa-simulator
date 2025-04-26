import { useGameState } from '../../../core/GameStateProvider.js';
import HomeownerGoals from '../homeowners/HomeownerGoals.js';
import HomeownerHouseCustomization from './HomeownerHouseCustomization.js';
import HomeownerPortrait from '../homeowners/HomeownerPortrait.js';
import HomeownerAction from './HomeownerAction.js';

const TurnPanel = ({ currentHomeowner, turnNumber, totalTurns }) => {
  const { gameState, advanceToNextTurn } = useGameState();

  if (!currentHomeowner) {
    return React.createElement(
      'div',
      { className: "content-block" },
      React.createElement(
        'div',
        { className: "content-block-header" },
        React.createElement(
          'div',
          { className: "header-with-icon" },
          React.createElement('span', { className: "header-icon" }, '🏠'),
          'House Customization'
        )
      ),
      React.createElement(
        'div',
        { className: "content-block-body" },
        React.createElement(
          'div',
          { className: "waiting-state" },
          React.createElement('div', { className: "waiting-icon" }, '⏳'),
          React.createElement('p', { className: "waiting-text" }, 'Waiting for the next homeowner to take their turn...'),
          React.createElement('p', { className: "waiting-subtext" }, 
            'Homeowners take turns customizing their properties.'
          )
        )
      )
    );
  }

  const currentAction = gameState.currentTurn.action;

  return React.createElement(
    'div',
    { className: "content-block" },
    React.createElement(
      'div',
      { className: "content-block-header" },
      React.createElement(
        'div',
        { className: "header-with-icon" },
        React.createElement('span', { className: "header-icon" }, '🏠'),
        'House Customization'
      ),
      React.createElement(
        'div',
        { className: "turn-counter" },
        `Turn ${turnNumber} of ${totalTurns}`
      )
    ),
    React.createElement(
      'div',
      { className: "content-block-body" },
      React.createElement(
        'div',
        { className: "turn-header" },
        // Use HomeownerPortrait in the turn avatar div
        React.createElement(
          'div', 
          { className: "turn-avatar" }, 
          currentHomeowner.portrait 
            ? React.createElement(HomeownerPortrait, { portrait: currentHomeowner.portrait, size: 40 })
            : '👤' // Fallback icon
        ),
        React.createElement(
          'div',
          null,
          React.createElement('div', { className: "turn-title" },
            `${currentHomeowner.name}'s Turn`
          ),
          React.createElement('div', { className: "turn-subtitle" }, 
            'This homeowner is customizing their property according to their goals.'
          )
        )
      ),

      React.createElement(
        'div',
        { className: "turn-section" },
        React.createElement('h4', { className: "section-heading" },
          React.createElement('span', { className: "section-heading-icon" }, '🎯'),
          'Homeowner Goals:'
        ),
        React.createElement(HomeownerGoals, { homeowner: currentHomeowner })
      ),

      // Replace HomeownerHouseCustomization with HomeownerAction
      React.createElement(
        'div',
        { className: "turn-section" },
        React.createElement('h4', { className: "section-heading" },
          React.createElement('span', { className: "section-heading-icon" }, '🔨'),
          'Current Action:'
        ),
        React.createElement(HomeownerAction, { action: currentAction })
      ),
      
      // Add Next Turn button
      React.createElement(
        'div',
        { className: "turn-actions" },
        React.createElement(
          'button',
          { 
            className: "btn btn-primary next-turn-btn",
            onClick: advanceToNextTurn,
            style: {
              marginTop: '20px',
              backgroundColor: 'var(--accent-color)',
              width: '100%',
              padding: '10px'
            }
          },
          '⏭️ Next Turn (DEV)'
        )
      )
    )
  );
};

export default TurnPanel;