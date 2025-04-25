import React from 'react';
import YardItem from './YardItem.js';

const HouseFrontYard = ({ items, grassColor }) => {
  return (
    <>
      {/* Front yard base */}
      <rect 
        x="0" 
        y="150" 
        width="150" 
        height="20" 
        fill={grassColor || "#7CFC00"} 
        stroke="#000" 
        strokeWidth="1"
      />
      
      {/* Yard items */}
      {items && items.map((item, index) => (
        <YardItem 
          key={index}
          type={item.type}
          x={item.x}
          y={160}
          color={item.color}
        />
      ))}
    </>
  );
};

export default HouseFrontYard;

