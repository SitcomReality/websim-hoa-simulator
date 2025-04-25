import { useGameState } from '../../../core/GameStateProvider.js';
import HomeownerGoals from '../homeowners/HomeownerGoals.js';
import HomeownerHouseCustomization from './HomeownerHouseCustomization.js';

const TurnPanel = ({ currentHomeowner, turnNumber, totalTurns }) => {
  const { gameState } = useGameState();

  // Changed outer div class from 'card' to 'content-block'
  // Changed header div class from 'card-header' to 'content-block-header'
  // Changed body div class from 'card-body' to 'content-block-body'

  if (!currentHomeowner) {
    return React.createElement(
      'div',
      { className: "content-block" },
      React.createElement(
        'div',
        { className: "content-block-header" },
        'House Customization'
      ),
      React.createElement(
        'div',
        { className: "content-block-body" },
        React.createElement('p', null, 'Waiting for the next homeowner to take their turn...')
      )
    );
  }

  return React.createElement(
    'div',
    { className: "content-block" },
    React.createElement(
      'div',
      { className: "content-block-header" },
      `House Customization - Turn ${turnNumber} of ${totalTurns}`
    ),
    React.createElement(
      'div',
      { className: "content-block-body" },
      React.createElement('h3', null, `${currentHomeowner.name}'s Turn`),
      React.createElement('p', null, 'This homeowner is now customizing their property according to their goals.'),

      React.createElement(
        'div',
        { style: { marginTop: '15px' } },
        React.createElement('h4', null, 'Homeowner Goals:'),
        React.createElement(HomeownerGoals, { homeowner: currentHomeowner })
      ),

      React.createElement(
        'div',
        { style: { marginTop: '15px' } },
        React.createElement('h4', null, 'Customization Preview:'),
        React.createElement(HomeownerHouseCustomization, { homeowner: currentHomeowner })
      )
    )
  );
};

export default TurnPanel;

