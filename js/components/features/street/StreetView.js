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
      // Ensure index is valid before accessing ref
      if (homeownerIndex < 0 || homeownerIndex >= houseLabelRefs.current.length) {
         setSpeechBubbleState(prev => ({ ...prev, visible: false }));
         return;
      }
      
      const labelRef = houseLabelRefs.current[homeownerIndex];

      if (labelRef?.current) {
        // Find the container relative to which the bubble should be positioned
        // This should be the element with class="street-view"
        const streetViewElement = labelRef.current.closest('.street-view'); 
        if (!streetViewElement) {
            console.warn("Could not find .street-view parent for positioning speech bubble.");
            setSpeechBubbleState(prev => ({ ...prev, visible: false }));
            return; // Exit if container not found
        }

        const labelRect = labelRef.current.getBoundingClientRect();
        const containerRect = streetViewElement.getBoundingClientRect();

        // Calculate position relative to the street-view container
        // Position the bubble's top edge relative to the label's top edge within the container
        const bubbleTop = labelRect.top - containerRect.top;
        // Position the bubble horizontally centered above the label
        const bubbleLeft = labelRect.left - containerRect.left + labelRect.width / 2;

        setSpeechBubbleState({
          content: thought,
          visible: true,
          position: {
             top: `${bubbleTop}px`,
             left: `${bubbleLeft}px`,
             // Use transform to shift the bubble up by its own height + a gap, and center horizontally
             transform: 'translate(-50%, calc(-100% - 10px))', 
             // max-width is set via CSS class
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
    // Added gameState.homeowners to dependency array in case the order/content changes
  }, [gameState.currentTurn?.homeowner?.id, gameState.currentTurn?.homeowner?.currentThought, gameState.homeowners]);


  return React.createElement(
    'div',
    { className: "street-view" },
    // Render houses and pass down refs
    houses.map((house, index) =>
      React.createElement(House, {
        key: house.id, // Use house.id for a stable key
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