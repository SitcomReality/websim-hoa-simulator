import React from 'react';

const DebateMessage = ({ message, homeowner }) => {
  return React.createElement(
    'div',
    { className: "debate-message" },
    React.createElement(
      'div',
      { style: { fontWeight: 'bold', marginBottom: '5px' } },
      `${homeowner.name} says:`
    ),
    React.createElement(
      'div',
      null,
      message.content
    ),
    message.supportedBy && message.supportedBy.length > 0 && React.createElement(
      'div',
      { style: { fontSize: '0.8rem', marginTop: '5px', fontStyle: 'italic' } },
      `Supported by the player (${message.supportedBy.length} influence)`
    )
  );
};

export default DebateMessage;

