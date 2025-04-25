import React from 'react';
import HomeownerCard from './HomeownerCard.js';

const HomeownersList = ({ homeowners }) => {
  return React.createElement(
    'div',
    { className: "card" },
    React.createElement(
      'div',
      { className: "card-header" },
      'Homeowners'
    ),
    React.createElement(
      'div',
      { className: "card-body", style: { maxHeight: '300px', overflowY: 'auto' } },
      homeowners.map((homeowner) => 
        React.createElement(HomeownerCard, { 
          key: homeowner.id, 
          homeowner: homeowner 
        })
      )
    )
  );
};

export default HomeownersList;

