import React from 'react';

const HouseWindows = ({ count, color, trimColor }) => {
  const renderWindows = () => {
    const windows = [];
    const windowWidth = 15;
    const spacing = (120 - (windowWidth * count)) / (count + 1);
    
    for (let i = 0; i < count; i++) {
      const xPos = 15 + spacing + (i * (windowWidth + spacing));
      
      // Window trim
      windows.push(
        <rect 
          key={`trim-${i}`}
          x={xPos - 2} 
          y="78" 
          width={windowWidth + 4} 
          height="24" 
          fill={trimColor} 
          stroke="#000" 
          strokeWidth="1"
        />
      );
      
      // Window glass
      windows.push(
        <rect 
          key={`window-${i}`}
          x={xPos} 
          y="80" 
          width={windowWidth} 
          height="20" 
          fill={color} 
          stroke="#000" 
          strokeWidth="1"
        />
      );
    }
    
    return windows;
  };

  return <>{renderWindows()}</>;
};

export default HouseWindows;

