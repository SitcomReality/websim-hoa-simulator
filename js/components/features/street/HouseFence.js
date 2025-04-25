import React from 'react';

const HouseFence = ({ color, style }) => {
  const renderFence = () => {
    switch (style) {
      case 'picket':
        return (
          <g>
            <rect 
              x="0" 
              y="145" 
              width="150" 
              height="5" 
              fill={color} 
              stroke="#000" 
              strokeWidth="1"
            />
            {Array.from({ length: 15 }).map((_, i) => (
              <rect 
                key={i}
                x={i * 10} 
                y="135" 
                width="5" 
                height="15" 
                fill={color} 
                stroke="#000" 
                strokeWidth="0.5"
              />
            ))}
          </g>
        );
      case 'ranch':
        return (
          <g>
            <rect 
              x="0" 
              y="145" 
              width="150" 
              height="5" 
              fill={color} 
              stroke="#000" 
              strokeWidth="1"
            />
            <rect 
              x="0" 
              y="135" 
              width="150" 
              height="5" 
              fill={color} 
              stroke="#000" 
              strokeWidth="1"
            />
            {Array.from({ length: 8 }).map((_, i) => (
              <rect 
                key={i}
                x={i * 20 + 10} 
                y="135" 
                width="5" 
                height="15" 
                fill={color} 
                stroke="#000" 
                strokeWidth="0.5"
              />
            ))}
          </g>
        );
      case 'none':
        return null;
      default:
        return (
          <rect 
            x="0" 
            y="145" 
            width="150" 
            height="5" 
            fill={color} 
            stroke="#000" 
            strokeWidth="1"
          />
        );
    }
  };

  return renderFence();
};

export default HouseFence;

