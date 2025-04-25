// No React import needed - use global React
const { useState } = React;
import BylawItem from './BylawItem.js';

const BylawsList = ({ bylaws }) => {
  const [expanded, setExpanded] = useState(false);
  
  return React.createElement(
    'div',
    { className: "card", style: { marginTop: '10px' } },
    React.createElement(
      'div',
      { 
        className: "card-header", 
        style: { cursor: 'pointer' }, 
        onClick: () => setExpanded(!expanded) 
      },
      `Neighborhood Bylaws ${expanded ? '▼' : '►'}`
    ),
    expanded && React.createElement(
      'div',
      { className: "card-body", style: { maxHeight: '300px', overflowY: 'auto' } },
      bylaws.length === 0 
        ? React.createElement('p', null, 'No bylaws established yet.')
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