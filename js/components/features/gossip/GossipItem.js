import React from 'react';

const GossipItem = ({ gossip }) => {
  return (
    <div className="gossip-item">
      <div style={{ fontSize: '0.8rem', color: '#666' }}>
        Day {gossip.day}, {gossip.time}
      </div>
      <div>{gossip.content}</div>
    </div>
  );
};

export default GossipItem;

