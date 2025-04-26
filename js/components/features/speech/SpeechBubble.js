// SpeechBubble component - displays thoughts/speech from homeowners
// No React import needed - use global React

const SpeechBubble = ({ content, position, visible }) => {
  if (!visible || !content) return null;

  const bubbleStyle = {
    position: 'absolute',
    maxWidth: '200px',
    padding: '10px 15px',
    borderRadius: '15px',
    backgroundColor: 'white',
    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
    fontSize: '0.85rem',
    zIndex: 10,
    ...position
  };

  const tailStyle = {
    position: 'absolute',
    width: 0,
    height: 0,
    borderLeft: '8px solid transparent',
    borderRight: '8px solid transparent',
    borderTop: '10px solid white',
    bottom: '-10px',
    left: '15px'
  };

  // Add dark mode styling support
  const darkModeStyles = `
    [data-theme="dark"] .speech-bubble {
      background-color: #232843;
      color: var(--text-color);
    }
    [data-theme="dark"] .speech-bubble-tail {
      border-top-color: #232843;
    }
  `;

  return React.createElement(
    'div',
    {
      className: 'speech-bubble',
      style: bubbleStyle
    },
    React.createElement('style', null, darkModeStyles),
    React.createElement('div', { className: 'speech-bubble-content' }, content),
    React.createElement('div', { className: 'speech-bubble-tail', style: tailStyle })
  );
};

export default SpeechBubble;