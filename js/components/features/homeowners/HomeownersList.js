import HomeownerCard from './HomeownerCard.js';

const HomeownersList = ({ homeowners }) => {
  return React.createElement(
    'div',
    { className: "content-block" },
    React.createElement(
      'div',
      { className: "content-block-header" },
      'Homeowners',
      React.createElement(
        'span',
        { style: { fontSize: '0.8rem', opacity: 0.7 } },
        `${homeowners.length} residents`
      )
    ),
    React.createElement(
      'div',
      { className: "content-block-body", style: { maxHeight: '400px', overflowY: 'auto', padding: '0.5rem' } },
      homeowners.map((homeowner) =>
        React.createElement(HomeownerCard, {
          key: homeowner.id,
          homeowner: homeowner
        })
      )
    )
  );
};

export default HomeownersList;

