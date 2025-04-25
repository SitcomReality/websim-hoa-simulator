import React from 'react';
import YardItem from './YardItem.js';

const HouseNatureStrip = ({ items, grassColor }) => {
  return (
    <>
      {/* Nature strip base */}
      <rect 
        x="0" 
        y="170" 
        width="150" 
        height="15" 
        fill={grassColor || "#7CFC00"} 
        stroke="#000" 
        strokeWidth="1"
      />
      
      {/* Nature strip items */}
      {items && items.map((item, index) => (
        <YardItem 
          key={index}
          type={item.type}
          x={item.x}
          y={175}
          color={item.color}
        />
      ))}
    </>
  );
};

export default HouseNatureStrip;

