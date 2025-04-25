import * as React from 'react';

const HouseWindows = ({ count, color, trimColor }) => {
  const windows = [];
  const w = 15;
  const spacing = (120 - w * count) / (count + 1);
  for (let i = 0; i < count; i++) {
    const xPos = 15 + spacing + i * (w + spacing);
    windows.push(
      React.createElement('rect', {
        key: `trim-${i}`, x: xPos - 2, y: '78',
        width: w + 4, height: '24', fill: trimColor,
        stroke: '#000', strokeWidth: '1'
      }),
      React.createElement('rect', {
        key: `glass-${i}`, x: xPos, y: '80',
        width: w, height: '20', fill: color,
        stroke: '#000', strokeWidth: '1'
      })
    );
  }
  return React.createElement(React.Fragment, null, ...windows);
};

export default HouseWindows;

