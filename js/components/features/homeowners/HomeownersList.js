import React from 'react';
import HomeownerCard from './HomeownerCard.js';

const HomeownersList = ({ homeowners }) => {
  return (
    <div className="card">
      <div className="card-header">Homeowners</div>
      <div className="card-body" style={{ maxHeight: '300px', overflowY: 'auto' }}>
        {homeowners.map((homeowner) => (
          <HomeownerCard 
            key={homeowner.id} 
            homeowner={homeowner} 
          />
        ))}
      </div>
    </div>
  );
};

export default HomeownersList;

