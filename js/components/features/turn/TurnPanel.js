import React from 'react';
import { useGameState } from '../../../core/GameStateProvider.js';
import HomeownerGoals from '../homeowners/HomeownerGoals.js';
import HomeownerHouseCustomization from './HomeownerHouseCustomization.js';

const TurnPanel = ({ currentHomeowner, turnNumber, totalTurns }) => {
  const { gameState } = useGameState();
  
  if (!currentHomeowner) {
    return React.createElement(
      'div',
      { className: "card" },
      React.createElement(
        'div',
        { className: "card-header" },
        'House Customization'
      ),
      React.createElement(
        'div',
        { className: "card-body" },
        React.createElement('p', null, 'Waiting for the next homeowner to take their turn...')
      )
    );
  }
  
  return React.createElement(
    'div',
    { className: "card" },
    React.createElement(
      'div',
      { className: "card-header" },
      `House Customization - Turn ${turnNumber} of ${totalTurns}`
    ),
    React.createElement(
      'div',
      { className: "card-body" },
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

