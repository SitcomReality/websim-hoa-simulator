// SpeechBubble component - displays thoughts/speech from homeowners
// No React import needed - use global React

const SpeechBubble = ({ content, position, visible }) => {
  // Allow rendering even if content is briefly null during visibility transitions,
  // but return null if not visible and no content.
  if (!visible && !content) return null;

  const bubbleClassName = `speech-bubble ${visible ? 'visible' : ''}`;

  // Apply position dynamically via style prop
  const bubbleStyle = {
    ...position,
    // Ensure visibility is controlled by opacity from the class for animations
    opacity: visible ? 1 : 0, 
    pointerEvents: visible ? 'auto' : 'none' // Allow interaction only when visible
  };

  return React.createElement(
    'div',
    {
      className: bubbleClassName,
      style: bubbleStyle,
      // Add role for accessibility if appropriate, e.g., role="tooltip" or "status"
      // 'aria-live': 'polite' could announce changes if needed
    },
    React.createElement('div', { className: 'speech-bubble-content' }, content || ''), // Render empty string if content is null/undefined but visible
    React.createElement('div', { className: 'speech-bubble-tail' }) // Tail styled purely by CSS
  );
};

export default SpeechBubble;