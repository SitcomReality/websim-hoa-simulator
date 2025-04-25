import GossipItem from './GossipItem.js';

const GossipFeed = ({ gossips }) => {
  return React.createElement(
    'div',
    { className: 'gossip-feed-container', style: { marginTop: '10px' } },
    React.createElement(
      'div',
      { className: 'gossip-feed-header' },
      'Neighborhood Gossip',
      React.createElement(
        'span',
        { style: { fontSize: '0.8rem', opacity: 0.7 } },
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
        : React.createElement('div', { 
            style: { 
              padding: '1rem', 
              textAlign: 'center', 
              color: '#888' 
            } 
          }, 'No neighborhood gossip yet...')
    )
  );
};

export default GossipFeed;

