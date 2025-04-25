import React from 'react';

const DebateMessage = ({ message, homeowner }) => {
  return (
    <div className="debate-message">
      <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>
        {homeowner.name} says:
      </div>
      <div>{message.content}</div>
      {message.supportedBy && message.supportedBy.length > 0 && (
        <div style={{ fontSize: '0.8rem', marginTop: '5px', fontStyle: 'italic' }}>
          Supported by the player ({message.supportedBy.length} influence)
        </div>
      )}
    </div>
  );
};

export default DebateMessage;

