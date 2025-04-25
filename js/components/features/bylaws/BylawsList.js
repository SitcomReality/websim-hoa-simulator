// No React import needed - use global React
const { useState } = React; // Use React.useState
import BylawItem from './BylawItem.js';

const BylawsList = ({ bylaws }) => {
  const [expanded, setExpanded] = useState(true); // Use React.useState

  return React.createElement(
    'div',
    { className: "content-block", style: { marginTop: '10px' } },
    React.createElement(
      'div',
      {
        className: "content-block-header",
        style: { cursor: 'pointer' },
        onClick: () => setExpanded(!expanded)
      },
      React.createElement(
        'div',
        { style: { display: 'flex', alignItems: 'center' } },
        React.createElement('span', {
          style: {
            marginRight: '5px',
            backgroundColor: 'var(--primary-color)',
            color: 'white',
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.8rem'
          }
        }, '§'),
        'Neighborhood Bylaws'
      ),
      React.createElement('span', null, expanded ? '▲' : '▼')
    ),
    expanded && React.createElement(
      'div',
      { className: "content-block-body", style: { maxHeight: '300px', overflowY: 'auto', padding: '0' } },
      bylaws.length === 0
        ? React.createElement('p', { style: { padding: '1rem' } }, 'No bylaws established yet.')
        : bylaws.map((bylaw, index) =>
            React.createElement(BylawItem, {
              key: index,
              bylaw: bylaw,
              index: index + 1
            })
          )
    )
  );
};

export default BylawsList;


