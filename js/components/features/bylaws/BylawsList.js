// No React import needed - use global React
const { useState } = React; // Use React.useState
import BylawItem from './BylawItem.js';

const BylawsList = ({ bylaws }) => {
  const [expanded, setExpanded] = useState(true); // Use React.useState

  return React.createElement(
    'div',
    { className: "content-block bylaw-list-container" },
    React.createElement(
      'div',
      {
        className: "content-block-header bylaw-header",
        onClick: () => setExpanded(!expanded)
      },
      React.createElement(
        'div',
        { className: "bylaw-header-title" },
        React.createElement('span', { className: "bylaw-icon" }, '§'),
        'Neighborhood Bylaws'
      ),
      React.createElement('span', { className: "expand-icon" }, expanded ? '▲' : '▼')
    ),
    expanded && React.createElement(
      'div',
      { className: "content-block-body bylaw-list-body" },
      bylaws.length === 0
        ? React.createElement('p', { className: "bylaw-empty-state" }, 'No bylaws established yet.')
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

