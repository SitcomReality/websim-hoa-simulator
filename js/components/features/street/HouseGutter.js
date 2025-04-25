import * as React from 'react';
import YardItem from './YardItem.js';

const HouseGutter = ({ isRoadside, color, items }) => {
  if (isRoadside) {
    const gutter = React.createElement('rect', {
      x: '0', y: '185', width: '150', height: '15',
      fill: '#888888', stroke: '#000', strokeWidth: '1'
    });
    const elems = (items || []).map((it, idx) =>
      React.createElement(YardItem, { key: idx, type: it.type, x: it.x, y: 190, color: it.color })
    );
    return React.createElement(React.Fragment, null, gutter, ...elems);
  }
  return React.createElement('rect', {
    x: '10', y: '58', width: '130', height: '2',
    fill: color || '#FFFFFF', stroke: '#000', strokeWidth: '0.5'
  });
};

export default HouseGutter;

