import HomeownerCard from './HomeownerCard.js';

const HomeownersList = ({ homeowners }) => {
  // Changed outer div class from 'card' to 'content-block'
  // Changed header div class from 'card-header' to 'content-block-header'
  // Changed body div class from 'card-body' to 'content-block-body'
  return React.createElement(
    'div',
    { className: "content-block" },
    React.createElement(
      'div',
      { className: "content-block-header" },
      'Homeowners'
    ),
    React.createElement(
      'div',
      { className: "content-block-body", style: { maxHeight: '300px', overflowY: 'auto' } },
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

