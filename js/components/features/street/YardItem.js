// No React import needed - use global React

const YardItem = ({ type, x, y, color }) => {
  switch (type) {
    case 'tree':
      return React.createElement(
        'g',
        null,
        React.createElement('rect', { x: x - 3, y: y - 15, width: '6', height: '15', fill: '#8B4513' }),
        React.createElement('circle', { cx: x, cy: y - 20, r: '10', fill: color || '#228B22' })
      );
    case 'car':
      return React.createElement(
        'g',
        null,
        React.createElement('rect', { x: x - 15, y: y - 8, width: '30', height: '8', fill: color || '#FF0000' }),
        React.createElement('circle', { cx: x - 8, cy: y, r: '3', fill: '#000' }),
        React.createElement('circle', { cx: x + 8, cy: y, r: '3', fill: '#000' })
      );
    case 'flower':
      return React.createElement(
        'g',
        null,
        React.createElement('rect', { x: x - 1, y: y - 8, width: '2', height: '8', fill: '#228B22' }),
        React.createElement('circle', { cx: x, cy: y - 10, r: '3', fill: color || '#FF69B4' })
      );
    case 'statue':
      return React.createElement(
        'g',
        null,
        React.createElement('rect', { x: x - 3, y: y - 10, width: '6', height: '10', fill: color || '#C0C0C0' }),
        React.createElement('circle', { cx: x, cy: y - 12, r: '3', fill: color || '#C0C0C0' })
      );
    default:
      return null;
  }
};

export default YardItem;