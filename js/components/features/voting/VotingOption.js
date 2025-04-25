import React from 'react';

const VotingOption = ({ option, votes, homeowners }) => {
  return (
    <div className="voting-option" style={{ padding: '10px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '5px' }}>
      <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>{option.text}</div>
      <div>
        <strong>Votes ({votes.length}):</strong>
        <ul style={{ marginTop: '5px', paddingLeft: '20px' }}>
          {votes.map((vote, idx) => {
            const homeowner = homeowners.find(h => h.id === vote.homeownerId);
            return (
              <li key={idx}>
                {homeowner ? homeowner.name : 'Unknown'} 
                {vote.influencedBy ? ' (influenced)' : ''}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default VotingOption;

