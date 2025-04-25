import * as React from 'react';
import YardItem from './YardItem.js';

const HouseNatureStrip = ({ items, grassColor }) => {
  const base = React.createElement('rect', {
    x: '0', y: '170', width: '150', height: '15',
    fill: grassColor || '#7CFC00', stroke: '#000', strokeWidth: '1'
  });
  const elems = (items || []).map((it, idx) =>
    React.createElement(YardItem, { key: idx, type: it.type, x: it.x, y: 175, color: it.color })
  );
  return React.createElement(React.Fragment, null, base, ...elems);
};

export default HouseNatureStrip;

