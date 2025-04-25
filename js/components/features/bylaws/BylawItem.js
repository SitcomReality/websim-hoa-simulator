const BylawItem = ({ bylaw, index }) => {
  return React.createElement(
    'div',
    { className: "bylaw-item" },
    React.createElement(
      'div',
      { className: "bylaw-row" },
      React.createElement('span', { className: "bylaw-section" }, `§${index}`),
      React.createElement('div', null,
        React.createElement('div', { className: "bylaw-text" }, bylaw.text),
        React.createElement(
          'div',
          { className: "bylaw-meta" },
          React.createElement('span', { className: "bylaw-date" }, `Added on Day ${bylaw.addedOn}`),
          bylaw.isAmbiguous && React.createElement(
            'span',
            { className: "badge badge-warning bylaw-badge" },
            'Ambiguous'
          )
        )
      )
    )
  );
};

export default BylawItem;

