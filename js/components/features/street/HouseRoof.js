import React from 'react';

const HouseRoof = ({ color, style }) => {
  // Different roof styles (gable, flat, etc.)
  const renderRoof = () => {
    switch (style) {
      case 'gable':
        return (
          <polygon 
            points="10,60 75,20 140,60" 
            fill={color} 
            stroke="#000" 
            strokeWidth="2"
          />
        );
      case 'flat':
        return (
          <rect 
            x="10" 
            y="50" 
            width="130" 
            height="10" 
            fill={color} 
            stroke="#000" 
            strokeWidth="2"
          />
        );
      case 'hipped':
        return (
          <polygon 
            points="10,60 30,30 120,30 140,60" 
            fill={color} 
            stroke="#000" 
            strokeWidth="2"
          />
        );
      default:
        return (
          <polygon 
            points="10,60 75,20 140,60" 
            fill={color} 
            stroke="#000" 
            strokeWidth="2"
          />
        );
    }
  };

  return renderRoof();
};

export default HouseRoof;

