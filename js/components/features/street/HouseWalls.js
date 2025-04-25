import * as React from 'react';

const HouseWalls = ({ color, style }) => {
  // Different wall styles (siding, brick, etc.)
  const renderWalls = () => {
    const baseWall = React.createElement('rect', {
      x: "15",
      y: "60",
      width: "120",
      height: "90",
      fill: color,
      stroke: "#000",
      strokeWidth: "2"
    });
    
    switch (style) {
      case 'brick':
        return React.createElement(
          React.Fragment,
          null,
          baseWall,
          React.createElement(
            'pattern',
            { id: "brickPattern", patternUnits: "userSpaceOnUse", width: "20", height: "10" },
            React.createElement('rect', { width: "20", height: "10", fill: color }),
            React.createElement('rect', { width: "9", height: "4", fill: "rgba(0,0,0,0.1)" }),
            React.createElement('rect', { x: "10", y: "5", width: "9", height: "4", fill: "rgba(0,0,0,0.1)" })
          ),
          React.createElement('rect', {
            x: "15",
            y: "60",
            width: "120",
            height: "90",
            fill: "url(#brickPattern)",
            stroke: "#000",
            strokeWidth: "2"
          })
        );
      case 'siding':
        return React.createElement(
          React.Fragment,
          null,
          baseWall,
          React.createElement(
            'pattern',
            { id: "sidingPattern", patternUnits: "userSpaceOnUse", width: "120", height: "10" },
            React.createElement('rect', { width: "120", height: "10", fill: color }),
            React.createElement('line', { x1: "0", y1: "10", x2: "120", y2: "10", stroke: "rgba(0,0,0,0.1)", strokeWidth: "1" })
          ),
          React.createElement('rect', {
            x: "15",
            y: "60",
            width: "120",
            height: "90",
            fill: "url(#sidingPattern)",
            stroke: "#000",
            strokeWidth: "2"
          })
        );
      default:
        return baseWall;
    }
  };

  return renderWalls();
};

export default HouseWalls;