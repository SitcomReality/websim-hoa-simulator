import * as React from 'react';

const HouseFence = ({ color, style }) => {
  switch (style) {
    case 'picket': {
      const rail = React.createElement('rect', {
        x: '0', y: '145', width: '150', height: '5',
        fill: color, stroke: '#000', strokeWidth: '1'
      });
      const posts = Array.from({ length: 15 }).map((_, i) =>
        React.createElement('rect', {
          key: `post-${i}`, x: i * 10, y: '135',
          width: '5', height: '15', fill: color,
          stroke: '#000', strokeWidth: '0.5'
        })
      );
      return React.createElement(React.Fragment, null, rail, ...posts);
    }
    case 'ranch': {
      const rails = [
        React.createElement('rect', { key: 'r1', x: '0', y: '145', width: '150', height: '5', fill: color, stroke: '#000', strokeWidth: '1' }),
        React.createElement('rect', { key: 'r2', x: '0', y: '135', width: '150', height: '5', fill: color, stroke: '#000', strokeWidth: '1' })
      ];
      const posts = Array.from({ length: 8 }).map((_, i) =>
        React.createElement('rect', {
          key: `p-${i}`, x: i * 20 + 10, y: '135',
          width: '5', height: '15', fill: color,
          stroke: '#000', strokeWidth: '0.5'
        })
      );
      return React.createElement(React.Fragment, null, ...rails, ...posts);
    }
    case 'none':
      return null;
    default:
      return React.createElement('rect', {
        x: '0', y: '145', width: '150', height: '5',
        fill: color, stroke: '#000', strokeWidth: '1'
      });
  }
};

export default HouseFence;

