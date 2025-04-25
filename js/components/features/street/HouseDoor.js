import React from 'react';

const HouseDoor = ({ color, position }) => {
  // Position can be 'left', 'center', or 'right'
  const getXPosition = () => {
    switch (position) {
      case 'left':
        return 30;
      case 'right':
        return 100;
      case 'center':
      default:
        return 65;
    }
  };

  return (
    <rect 
      x={getXPosition()} 
      y="110" 
      width="20" 
      height="40" 
      fill={color} 
      stroke="#000" 
      strokeWidth="1"
    />
  );
};

export default HouseDoor;

