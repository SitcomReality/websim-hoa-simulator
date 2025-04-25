import React from 'react';

const BylawItem = ({ bylaw, index }) => {
  return (
    <div className="bylaw-item" style={{ marginBottom: '10px', padding: '8px', backgroundColor: '#f9f9f9', borderRadius: '3px' }}>
      <div><strong>§{index}:</strong> {bylaw.text}</div>
      {bylaw.addedOn && (
        <div style={{ fontSize: '0.8rem', fontStyle: 'italic', marginTop: '3px' }}>
          Added on Day {bylaw.addedOn}
        </div>
      )}
      {bylaw.isAmbiguous && (
        <div className="badge badge-warning" style={{ marginTop: '5px', fontSize: '0.7rem' }}>
          Ambiguous
        </div>
      )}
    </div>
  );
};

export default BylawItem;

