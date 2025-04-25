import GossipItem from './GossipItem.js';

const GossipFeed = ({ gossips }) => {
  return React.createElement(
    'div',
    { className: 'gossip-feed-container', style: { marginTop: '10px' } },
    React.createElement(
      'div',
      { className: 'gossip-feed-header' },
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