import * as React from 'react';

const HouseRoof = ({ color, style }) => {
  switch (style) {
    case 'gable':
      return React.createElement('polygon', { points: '10,60 75,20 140,60', fill: color, stroke: '#000', strokeWidth: '2' });
    case 'flat':
      return React.createElement('rect', { x: '10', y: '50', width: '130', height: '10', fill: color, stroke: '#000', strokeWidth: '2' });
    case 'hipped':
      return React.createElement('polygon', { points: '10,60 30,30 120,30 140,60', fill: color, stroke: '#000', strokeWidth: '2' });
    default:
      return React.createElement('polygon', { points: '10,60 75,20 140,60', fill: color, stroke: '#000', strokeWidth: '2' });
  }
};

export default HouseRoof;

