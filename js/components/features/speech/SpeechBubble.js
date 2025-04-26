// SpeechBubble component - displays thoughts/speech from homeowners
// No React import needed - use global React

const SpeechBubble = ({ content, position, visible }) => {
  // Add debugging to help track issues
  const hasContent = !!content;
  const isVisible = !!visible;
  
  console.log("SpeechBubble: Rendering with props:", { content, position, visible, hasContent, isVisible }); // Log props received

  // Only render if we should be visible AND have content
  if (!hasContent || !isVisible) {
    console.log("SpeechBubble: Not rendering (no content or not visible).");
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
  
  console.log("SpeechBubble: Rendering element with style:", bubbleStyle);

  return React.createElement(
    'div',
    {
      className: 'speech-bubble visible', // Ensure 'visible' class is always added when rendered
      style: bubbleStyle
    },
    React.createElement('div', { className: 'speech-bubble-content' }, content),
    React.createElement('div', { className: 'speech-bubble-tail' })
  );
};

export default SpeechBubble;