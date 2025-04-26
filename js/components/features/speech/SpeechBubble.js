// SpeechBubble component - displays thoughts/speech from homeowners
// No React import needed - use global React

const SpeechBubble = ({ content, position, visible }) => {
  // Add debugging to help track issues
  const hasContent = !!content;
  const isVisible = !!visible;
  
  // Only render if we should be visible
  if (!hasContent || !isVisible) {
    return null;
  }

  // Base styles that will always be applied
  const bubbleStyle = {
    position: 'absolute',
    maxWidth: '300px',
    padding: '10px 15px',
    borderRadius: '15px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
    zIndex: 100,
    // Add any explicit position provided
    ...position
  };

  return React.createElement(
    'div',
    {
      className: 'speech-bubble visible',
      style: bubbleStyle
    },
    React.createElement('div', { className: 'speech-bubble-content' }, content),
    React.createElement('div', { className: 'speech-bubble-tail' })
  );
};

export default SpeechBubble;