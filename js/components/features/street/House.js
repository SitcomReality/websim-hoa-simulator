import React from 'react';
import { useGameState } from '../../../core/GameStateProvider.js';
import HouseRoof from './HouseRoof.js';
import HouseWalls from './HouseWalls.js';
import HouseDoor from './HouseDoor.js';
import HouseWindows from './HouseWindows.js';
import HouseFrontYard from './HouseFrontYard.js';
import HouseFence from './HouseFence.js';
import HouseNatureStrip from './HouseNatureStrip.js';
import HouseGutter from './HouseGutter.js';

const House = ({ house, position }) => {
  const { gameState } = useGameState();
  const homeowner = gameState.homeowners.find(h => h.house.id === house.id);
  
  return (
    <div className="house-container">
      <div style={{ textAlign: 'center', marginBottom: '5px' }}>
        <strong>{homeowner.name}</strong>
        <div>Equity: {homeowner.equity}</div>
      </div>
      <svg width="150" height="200" viewBox="0 0 150 200">
        <HouseRoof 
          color={house.roofColor} 
          style={house.roofStyle}
        />
        <HouseWalls 
          color={house.wallColor} 
          style={house.wallStyle}
        />
        <HouseGutter 
          color={house.gutterColor}
        />
        <HouseDoor 
          color={house.doorColor} 
          position={house.doorPosition}
        />
        <HouseWindows 
          count={house.windowCount} 
          color={house.windowColor} 
          trimColor={house.windowTrimColor}
        />
        <HouseFrontYard 
          items={house.frontYardItems}
          grassColor={house.grassColor}
        />
        <HouseFence 
          color={house.fenceColor} 
          style={house.fenceStyle}
        />
        <HouseNatureStrip 
          items={house.natureStripItems}
          grassColor={house.natureStripColor}
        />
        <HouseGutter 
          isRoadside={true}
          items={house.roadsideItems}
        />
      </svg>
    </div>
  );
};

export default House;

