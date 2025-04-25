import React from 'react';
import GossipItem from './GossipItem.js';

const GossipFeed = ({ gossips }) => {
  return (
    <div className="card" style={{ marginTop: '10px' }}>
      <div className="card-header">Gossip Feed</div>
      <div className="gossip-feed">
        {gossips && gossips.length > 0 ? (
          gossips.map((gossip, index) => (
            <GossipItem
              key={index}
              gossip={gossip}
            />
          ))
        ) : (
          <p>No neighborhood gossip yet...</p>
        )}
      </div>
    </div>
  );
};

export default GossipFeed;

