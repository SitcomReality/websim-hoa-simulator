// No React import needed - use global React
const { useState, useEffect, useRef, createRef } = React; // Import necessary hooks
import { useGameState } from '../../../core/GameStateProvider.js'; // Import GameState hook
import House from './House.js';
import SpeechBubble from '../speech/SpeechBubble.js';

const StreetView = ({ houses, onShowHomeownerDetails, onUpdateSpeechBubble }) => {
  const { gameState } = useGameState(); // Access game state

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
         onUpdateSpeechBubble({ content: null, visible: false, position: { top: 0, left: 0 } });
         return;
      }
      
      const labelRef = houseLabelRefs.current[homeownerIndex];

      if (labelRef?.current) {
        // Find the container relative to which the bubble should be positioned
        const streetViewContainer = labelRef.current.closest('.street-view-container'); 
        if (!streetViewContainer) {
            console.warn("Could not find .street-view-container parent for positioning speech bubble.");
            onUpdateSpeechBubble({ content: null, visible: false, position: { top: 0, left: 0 } });
            return; // Exit if container not found
        }

        const labelRect = labelRef.current.getBoundingClientRect();
        const containerRect = streetViewContainer.getBoundingClientRect();

        // Calculate position relative to the street-view-container
        const bubbleTop = labelRect.top - containerRect.top;
        const bubbleLeft = labelRect.left - containerRect.left + labelRect.width / 2;

        onUpdateSpeechBubble({
          content: thought,
          visible: true,
          position: {
             top: `${bubbleTop}px`,
             left: `${bubbleLeft}px`,
             // Use transform to shift the bubble up by its own height + a gap, and center horizontally
             transform: 'translate(-50%, calc(-100% - 10px))', 
          }
        });
      } else {
        // If ref not ready, hide bubble
        onUpdateSpeechBubble({ content: null, visible: false, position: { top: 0, left: 0 } });
      }
    } else {
      // Hide bubble if no thought or no current homeowner
      onUpdateSpeechBubble({ content: null, visible: false, position: { top: 0, left: 0 } });
    }
  }, [gameState.currentTurn?.homeowner?.id, gameState.currentTurn?.homeowner?.currentThought, gameState.homeowners, onUpdateSpeechBubble]);

  return React.createElement(
    'div',
    { className: "street-view" },
    // Only render houses here
    houses.map((house, index) =>
      React.createElement(House, {
        key: house.id,
        house: house,
        position: index,
        onShowHomeownerDetails,
        labelRef: houseLabelRefs.current[index]
      })
    )
  );
};

export default StreetView;