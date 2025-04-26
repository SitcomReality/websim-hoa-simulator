// SpeechBubble component - displays thoughts/speech from homeowners
// No React import needed - use global React

const SpeechBubble = ({ content, position, visible }) => {
  // Return null if not visible or no content
  if (!content || !visible) return null;

  // Use CSS classes for styling and visibility control
  const bubbleClassName = `speech-bubble ${visible ? 'visible' : ''}`;

  // Apply position dynamically via style prop
  const bubbleStyle = {
    ...position
  };

  return React.createElement(
    'div',
    {
      className: bubbleClassName,
      style: bubbleStyle
    },
    React.createElement('div', { className: 'speech-bubble-content' }, content),
    React.createElement('div', { className: 'speech-bubble-tail' }) // Tail styled purely by CSS
  );
};

export default SpeechBubble;