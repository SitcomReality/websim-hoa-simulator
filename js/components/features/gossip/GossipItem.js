const GossipItem = ({ gossip }) => {
  // Determine if this is morning/special message or regular gossip
  const isSpecial = gossip.content.includes('Welcome') || 
                    gossip.content.includes('begins') || 
                    gossip.content.includes('sun rises');
  
  return React.createElement(
    'div',
    { className: 'gossip-item' },
    React.createElement(
      'div',
      { 
        style: { 
          fontSize: '0.75rem', 
          color: '#666',
          display: 'flex',
          alignItems: 'center',
          marginBottom: '4px'
        } 
      },
      isSpecial ? '☀️' : '💬',
      React.createElement('span', { style: { marginLeft: '5px' } }, 
        `Day ${gossip.day}, ${gossip.time}`
      )
    ),
    React.createElement(
      'div',
      { style: { 
        fontWeight: isSpecial ? 'bold' : 'normal',
        color: isSpecial ? 'var(--accent-color)' : 'inherit'
      }},
      gossip.content
    )
  );
};

export default GossipItem;