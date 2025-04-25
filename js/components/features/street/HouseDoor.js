import * as React from 'react';

const HouseDoor = ({ color, position }) => {
  const getX = () => {
    switch (position) {
      case 'left': return 30;
      case 'right': return 100;
      default: return 65;
    }
  };

  return React.createElement('rect', {
    x: getX(), y: '110', width: '20', height: '40',
    fill: color, stroke: '#000', strokeWidth: '1'
  });
};

export default HouseDoor;

