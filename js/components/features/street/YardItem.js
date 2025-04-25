import React from 'react';

const YardItem = ({ type, x, y, color }) => {
  const renderItem = () => {
    switch (type) {
      case 'tree':
        return (
          <g>
            <rect x={x - 3} y={y - 15} width="6" height="15" fill="#8B4513" />
            <circle cx={x} cy={y - 20} r="10" fill={color || "#228B22"} />
          </g>
        );
      case 'car':
        return (
          <g>
            <rect x={x - 15} y={y - 8} width="30" height="8" fill={color || "#FF0000"} />
            <circle cx={x - 8} cy={y} r="3" fill="#000" />
            <circle cx={x + 8} cy={y} r="3" fill="#000" />
          </g>
        );
      case 'flower':
        return (
          <g>
            <rect x={x - 1} y={y - 8} width="2" height="8" fill="#228B22" />
            <circle cx={x} cy={y - 10} r="3" fill={color || "#FF69B4"} />
          </g>
        );
      case 'statue':
        return (
          <g>
            <rect x={x - 3} y={y - 10} width="6" height="10" fill={color || "#C0C0C0"} />
            <circle cx={x} cy={y - 12} r="3" fill={color || "#C0C0C0"} />
          </g>
        );
      default:
        return null;
    }
  };

  return renderItem();
};

export default YardItem;

