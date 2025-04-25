import GossipItem from './GossipItem.js';

const GossipFeed = ({ gossips }) => {
  return React.createElement(
    'div',
    { className: 'gossip-feed-container' },
    React.createElement(
      'div',
      { className: 'gossip-feed-header' },
      'Neighborhood Gossip',
      React.createElement(
        'span',
        { className: 'gossip-feed-count' },
        `${gossips.length} messages`
      )
    ),
    React.createElement(
      'div',
      { className: 'gossip-feed' },
      gossips && gossips.length > 0
        ? gossips.map((gossip, index) =>
            React.createElement(GossipItem, { key: index, gossip: gossip })
          )
        : React.createElement('div', { className: 'gossip-empty-state' }, 'No neighborhood gossip yet...')
    )
  );
};

export default GossipFeed;

