import React from 'react';
import YardItem from './YardItem.js';

const HouseGutter = ({ isRoadside, color, items }) => {
  if (isRoadside) {
    return (
      <>
        {/* Roadside gutter */}
        <rect 
          x="0" 
          y="185" 
          width="150" 
          height="15" 
          fill="#888888" 
          stroke="#000" 
          strokeWidth="1"
        />
        
        {/* Roadside items (cars, etc.) */}
        {items && items.map((item, index) => (
          <YardItem 
            key={index}
            type={item.type}
            x={item.x}
            y={190}
            color={item.color}
          />
        ))}
      </>
    );
  } else {
    // House gutter/fascia
    return (
      <rect 
        x="10" 
        y="58" 
        width="130" 
        height="2" 
        fill={color || "#FFFFFF"} 
        stroke="#000" 
        strokeWidth="0.5"
      />
    );
  }
};

export default HouseGutter;

