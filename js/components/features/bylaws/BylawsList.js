// No React import needed - use global React
const { useState } = React;
import BylawItem from './BylawItem.js';

const BylawsList = ({ bylaws }) => {
  const [expanded, setExpanded] = useState(false);

  // Changed outer div class from 'card' to 'content-block'
  // Changed header div class from 'card-header' to 'content-block-header'
  // Changed body div class from 'card-body' to 'content-block-body'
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
      `Neighborhood Bylaws ${expanded ? '▼' : '►'}`
    ),
    expanded && React.createElement(
      'div',
      { className: "content-block-body", style: { maxHeight: '300px', overflowY: 'auto' } },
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

