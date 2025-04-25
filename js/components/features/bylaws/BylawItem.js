const BylawItem = ({ bylaw, index }) => {
  return React.createElement(
    'div',
    { className: "bylaw-item" },
    React.createElement(
      'div',
      { style: { display: 'flex', alignItems: 'flex-start' } },
      React.createElement('span', { 
        style: { 
          minWidth: '24px',
          marginRight: '8px',
          fontWeight: 'bold',
          color: 'var(--primary-color)',
          fontSize: '0.9rem'
        } 
      }, `§${index}`),
      React.createElement('div', null,
        React.createElement('div', { style: { fontWeight: 'medium' } }, bylaw.text),
        React.createElement(
          'div',
          { style: { fontSize: '0.75rem', color: '#666', marginTop: '5px', display: 'flex', alignItems: 'center' } },
          React.createElement('span', null, `Added on Day ${bylaw.addedOn}`),
          bylaw.isAmbiguous && React.createElement(
            'span',
            { 
              className: "badge badge-warning", 
              style: { marginLeft: '8px', fontSize: '0.65rem' } 
            },
            'Ambiguous'
          )
        )
      )
    )
  );
};

export default BylawItem;

