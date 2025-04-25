const DebateMessage = ({ message, homeowner }) => {
  // Determine if this message is supported by the player
  const isSupported = message.supportedBy && message.supportedBy.length > 0;
  
  return React.createElement(
    'div',
    { 
      className: "debate-message",
      style: {
        borderLeft: isSupported ? '4px solid var(--accent-color)' : '4px solid var(--primary-color)'
      }
    },
    React.createElement(
      'div',
      { 
        style: { 
          fontWeight: 'bold', 
          marginBottom: '5px',
          color: isSupported ? 'var(--accent-color)' : 'var(--primary-color)',
          display: 'flex',
          alignItems: 'center'
        } 
      },
      React.createElement('span', { 
        style: { 
          width: '24px', 
          height: '24px', 
          backgroundColor: isSupported ? 'var(--accent-color)' : 'var(--primary-color)', 
          color: 'white',
          borderRadius: '50%',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: '8px',
          fontSize: '0.9rem'
        } 
      }, '👤'),
      `${homeowner.name} says:`
    ),
    React.createElement(
      'div',
      null,
      message.content
    ),
    isSupported && React.createElement(
      'div',
      { 
        style: { 
          fontSize: '0.8rem', 
          marginTop: '10px', 
          padding: '5px 8px',
          backgroundColor: 'rgba(244, 162, 97, 0.1)',
          borderRadius: '5px',
          color: 'var(--accent-color)',
          display: 'inline-block'
        } 
      },
      React.createElement('span', { style: { marginRight: '5px' } }, '✨'),
      `Supported by you (${message.supportedBy.length} influence)`
    )
  );
};

export default DebateMessage;