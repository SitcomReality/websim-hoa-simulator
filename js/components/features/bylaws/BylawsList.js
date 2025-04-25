import React, { useState } from 'react';
import BylawItem from './BylawItem.js';

const BylawsList = ({ bylaws }) => {
  const [expanded, setExpanded] = useState(false);
  
  return (
    <div className="card" style={{ marginTop: '10px' }}>
      <div className="card-header" style={{ cursor: 'pointer' }} onClick={() => setExpanded(!expanded)}>
        Neighborhood Bylaws {expanded ? '▼' : '►'}
      </div>
      {expanded && (
        <div className="card-body" style={{ maxHeight: '300px', overflowY: 'auto' }}>
          {bylaws.length === 0 ? (
            <p>No bylaws established yet.</p>
          ) : (
            bylaws.map((bylaw, index) => (
              <BylawItem 
                key={index}
                bylaw={bylaw}
                index={index + 1}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default BylawsList;

