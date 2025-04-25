import React from 'react';
import House from './House.js';

const StreetView = ({ houses }) => {
  return (
    <div className="street-view">
      {houses.map((house, index) => (
        <House key={index} house={house} position={index} />
      ))}
    </div>
  );
};

export default StreetView;

