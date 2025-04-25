import React from 'react';
import GossipItem from './GossipItem.js';

const GossipFeed = ({ gossips }) => {
  return React.createElement(
    'div',
    { className: 'card', style: { marginTop: '10px' } },
    React.createElement(
      'div',
      { className: 'card-header' },
      'Gossip Feed'
    ),
    React.createElement(
      'div',
      { className: 'gossip-feed' },
      gossips && gossips.length > 0
        ? gossips.map((gossip, index) =>
            React.createElement(GossipItem, { key: index, gossip: gossip })
          )
        : React.createElement('p', null, 'No neighborhood gossip yet...')
    )
  );
};

export default GossipFeed;


