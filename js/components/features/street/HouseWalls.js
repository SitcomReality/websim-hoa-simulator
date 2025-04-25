import React from 'react';

const HouseWalls = ({ color, style }) => {
  // Different wall styles (siding, brick, etc.)
  const renderWalls = () => {
    const baseWall = (
      <rect 
        x="15" 
        y="60" 
        width="120" 
        height="90" 
        fill={color} 
        stroke="#000" 
        strokeWidth="2"
      />
    );
    
    switch (style) {
      case 'brick':
        return (
          <>
            {baseWall}
            <pattern id="brickPattern" patternUnits="userSpaceOnUse" width="20" height="10">
              <rect width="20" height="10" fill={color} />
              <rect width="9" height="4" fill="rgba(0,0,0,0.1)" />
              <rect x="10" y="5" width="9" height="4" fill="rgba(0,0,0,0.1)" />
            </pattern>
            <rect 
              x="15" 
              y="60" 
              width="120" 
              height="90" 
              fill="url(#brickPattern)" 
              stroke="#000" 
              strokeWidth="2"
            />
          </>
        );
      case 'siding':
        return (
          <>
            {baseWall}
            <pattern id="sidingPattern" patternUnits="userSpaceOnUse" width="120" height="10">
              <rect width="120" height="10" fill={color} />
              <line x1="0" y1="10" x2="120" y2="10" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
            </pattern>
            <rect 
              x="15" 
              y="60" 
              width="120" 
              height="90" 
              fill="url(#sidingPattern)" 
              stroke="#000" 
              strokeWidth="2"
            />
          </>
        );
      default:
        return baseWall;
    }
  };

  return renderWalls();
};

export default HouseWalls;

