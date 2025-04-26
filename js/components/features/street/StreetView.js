// No React import needed - use global React
const { useState, useEffect, useRef, createRef } = React; // Import necessary hooks
import { useGameState } from '../../../core/GameStateProvider.js'; // Import GameState hook
import House from './House.js';
import SpeechBubble from '../speech/SpeechBubble.js';

const StreetView = ({ houses, onShowHomeownerDetails }) => {
  const { gameState } = useGameState(); // Access game state
  const [speechBubbleState, setSpeechBubbleState] = useState({
    content: null,
    visible: false,
    position: { top: 0, left: 0 },
  });

  // Create refs for each house label
  const houseLabelRefs = useRef([]);
  houseLabelRefs.current = houses.map(
    (_, i) => houseLabelRefs.current[i] ?? createRef()
  );

  // Effect to update speech bubble based on current turn
  useEffect(() => {
    const currentTurnHomeowner = gameState.currentTurn?.homeowner;
    const thought = currentTurnHomeowner?.currentThought;

    if (currentTurnHomeowner && thought) {
      const homeownerIndex = gameState.homeowners.findIndex(h => h.id === currentTurnHomeowner.id);
      const labelRef = houseLabelRefs.current[homeownerIndex];

      if (labelRef?.current) {
        const streetViewContainer = labelRef.current.closest('.street-view-container');
        if (!streetViewContainer) return; // Exit if container not found

        const labelRect = labelRef.current.getBoundingClientRect();
        const containerRect = streetViewContainer.getBoundingClientRect();

        // Calculate position relative to the street-view-container
        const bubbleTop = labelRect.top - containerRect.top - 80; // Adjust Y offset (lower)
        const bubbleLeft = labelRect.left - containerRect.left + labelRect.width / 2; // Center horizontally relative to label

        setSpeechBubbleState({
          content: thought,
          visible: true,
          position: {
             top: `${bubbleTop}px`,
             left: `${bubbleLeft}px`,
             transform: 'translateX(-50%)', // Center bubble above the label
             // Adjust max-width if needed via CSS class
          }
        });
      } else {
        // If ref not ready, hide bubble
         setSpeechBubbleState(prev => ({ ...prev, visible: false }));
      }
    } else {
      // Hide bubble if no thought or no current homeowner
      setSpeechBubbleState(prev => ({ ...prev, visible: false }));
    }
  }, [gameState.currentTurn?.homeowner?.id, gameState.currentTurn?.homeowner?.currentThought, gameState.homeowners]);


  return React.createElement(
    'div',
    { className: "street-view" },
    // Render houses and pass down refs
    houses.map((house, index) =>
      React.createElement(House, {
        key: index,
        house: house,
        position: index,
        onShowHomeownerDetails,
        labelRef: houseLabelRefs.current[index] // Pass the ref to the House
      })
    ),
    // Render the speech bubble outside the map, positioned absolutely
    React.createElement(SpeechBubble, {
      content: speechBubbleState.content,
      position: speechBubbleState.position,
      visible: speechBubbleState.visible
    })
  );
};

export default StreetView;