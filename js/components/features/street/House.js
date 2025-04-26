import { useGameState } from '../../../core/GameStateProvider.js';
import HouseRoof from './HouseRoof.js';
import HouseWalls from './HouseWalls.js';
import HouseDoor from './HouseDoor.js';
import HouseWindows from './HouseWindows.js';
import HouseFrontYard from './HouseFrontYard.js';
import HouseFence from './HouseFence.js';
import HouseNatureStrip from './HouseNatureStrip.js';
import HouseGutter from './HouseGutter.js';
import HomeownerPortrait from '../homeowners/HomeownerPortrait.js';

const House = ({ house, position }) => {
  const { gameState } = useGameState();
  const homeowner = gameState.homeowners.find(h => h.house.id === house.id) || {
    name: 'Unknown',
    equity: '?',
    portrait: null
  };
  const isCurrentTurn = gameState.currentTurn?.homeowner?.id === homeowner.id;

  return React.createElement(
    'div',
    { className: "house-container" },
    React.createElement(
      'div',
      { className: `house-label-container ${isCurrentTurn ? 'current-turn' : ''}` },
      homeowner.portrait && React.createElement(HomeownerPortrait, { portrait: homeowner.portrait, size: 30 }),
      React.createElement(
        'div',
        { className: 'house-label-text' },
        React.createElement('strong', null, homeowner.name),
        React.createElement('div', { className: 'equity-text' }, `Equity: ${homeowner.equity}`)
      )
    ),
    React.createElement(
      'svg',
      { width: "150", height: "200", viewBox: "0 0 150 200", className: 'house-svg' },
      React.createElement(HouseRoof, {
        color: house.roofColor,
        style: house.roofStyle
      }),
      React.createElement(HouseWalls, {
        color: house.wallColor,
        style: house.wallStyle
      }),
      React.createElement(HouseGutter, {
        color: house.gutterColor
      }),
      React.createElement(HouseDoor, {
        color: house.doorColor,
        position: house.doorPosition
      }),
      React.createElement(HouseWindows, {
        count: house.windowCount,
        color: house.windowColor,
        trimColor: house.windowTrimColor
      }),
      React.createElement(HouseFrontYard, {
        items: house.frontYardItems,
        grassColor: house.grassColor
      }),
      React.createElement(HouseFence, {
        color: house.fenceColor,
        style: house.fenceStyle
      }),
      React.createElement(HouseNatureStrip, {
        items: house.natureStripItems,
        grassColor: house.natureStripColor
      }),
      React.createElement(HouseGutter, {
        isRoadside: true,
        items: house.roadsideItems
      })
    )
  );
};

export default House;