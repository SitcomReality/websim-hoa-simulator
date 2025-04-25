// Remove inline styles, use CSS classes for timestamp and content
const GossipItem = ({ gossip }) => {
  const isSpecial = gossip.content.includes('Welcome') ||
                    gossip.content.includes('begins') ||
                    gossip.content.includes('sun rises');

  return React.createElement(
    'div',
    { className: `gossip-item ${isSpecial ? 'special' : ''}` },
    React.createElement(
      'div',
      { className: 'gossip-timestamp' },
      isSpecial ? '☀️' : '💬',
      React.createElement('span', { className: 'gossip-time' }, `Day ${gossip.day}, ${gossip.time}`)
    ),
    React.createElement(
      'div',
      { className: isSpecial ? 'gossip-content special' : 'gossip-content' },
      gossip.content
    )
  );
};

export default GossipItem;