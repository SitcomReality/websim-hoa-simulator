import React from 'react';

const VotingOption = ({ option, votes, homeowners }) => {
  const items = votes.map((v, i) => {
    const h = homeowners.find(hm => hm.id === v.homeownerId);
    const text = h ? h.name : 'Unknown';
    return React.createElement('li', { key: i }, `${text}${v.influencedBy ? ' (influenced)' : ''}`);
  });

  return React.createElement(
    'div',
    {
      className: 'voting-option',
      style: { padding: '10px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '5px' }
    },
    React.createElement('div', { style: { fontWeight: 'bold', marginBottom: '5px' } }, option.text),
    React.createElement(
      'div',
      null,
      React.createElement('strong', null, `Votes (${votes.length}):`),
      React.createElement('ul', { style: { marginTop: '5px', paddingLeft: '20px' } }, ...items)
    )
  );
};

export default VotingOption;

