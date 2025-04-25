import * as React from 'react';
import House from './House.js';

const StreetView = ({ houses }) => {
  return React.createElement(
    'div',
    { className: "street-view" },
    houses.map((house, index) => 
      React.createElement(House, { key: index, house: house, position: index })
    )
  );
};

export default StreetView;

