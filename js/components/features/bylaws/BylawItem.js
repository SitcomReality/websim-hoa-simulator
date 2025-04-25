import React from 'react';

const BylawItem = ({ bylaw, index }) => {
  return React.createElement(
    'div',
    { className: "bylaw-item", style: { marginBottom: '10px', padding: '8px', backgroundColor: '#f9f9f9', borderRadius: '3px' } },
    React.createElement(
      'div',
      null,
      React.createElement('strong', null, `§${index}:`),
      ` ${bylaw.text}`
    ),
    bylaw.addedOn && React.createElement(
      'div',
      { style: { fontSize: '0.8rem', fontStyle: 'italic', marginTop: '3px' } },
      `Added on Day ${bylaw.addedOn}`
    ),
    bylaw.isAmbiguous && React.createElement(
      'div',
      { className: "badge badge-warning", style: { marginTop: '5px', fontSize: '0.7rem' } },
      'Ambiguous'
    )
  );
};

export default BylawItem;

