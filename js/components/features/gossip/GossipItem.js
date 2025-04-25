import React from 'react';

const GossipItem = ({ gossip }) => {
  return React.createElement(
    'div',
    { className: 'gossip-item' },
    React.createElement(
      'div',
      { style: { fontSize: '0.8rem', color: '#666' } },
      `Day ${gossip.day}, ${gossip.time}`
    ),
    React.createElement(
      'div',
      null,
      gossip.content
    )
  );
};

export default GossipItem;


