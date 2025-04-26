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

  // Refs for each house label container
  const houseLabelRefs = useRef([]);

  // Effect to manage the size and creation of refs based on the houses array
  useEffect(() => {
    // Ensure refs array matches the number of houses
    houseLabelRefs.current = Array(houses.length).fill().map(
      (_, i) => houseLabelRefs.current[i] || createRef()
    );
  }, [houses.length]); // Rerun only if the number of houses changes

  // Effect to update speech bubble based on current turn homeowner and their thought
  useEffect(() => {
    const currentTurnHomeowner = gameState.currentTurn?.homeowner;
    const thought = currentTurnHomeowner?.currentThought;
    let isMounted = true; // Flag to prevent state updates if component unmounts

    if (currentTurnHomeowner && thought) {
      const homeownerIndex = gameState.homeowners.findIndex(h => h.id === currentTurnHomeowner.id);

      // Ensure index is valid and ref exists
      if (homeownerIndex >= 0 && homeownerIndex < houseLabelRefs.current.length) {
        const labelRef = houseLabelRefs.current[homeownerIndex];

        // Use requestAnimationFrame to wait for layout before measuring
        requestAnimationFrame(() => {
          if (!isMounted || !labelRef?.current) {
              if (isMounted) {
                  setSpeechBubbleState(prev => ({ ...prev, content: null, visible: false }));
              }
              return;
          }

          // Find the container relative to which the bubble should be positioned
          const streetViewElement = labelRef.current.closest('.street-view');
          if (!streetViewElement) {
              console.warn("Could not find .street-view parent for positioning speech bubble.");
              setSpeechBubbleState(prev => ({ ...prev, content: null, visible: false }));
              return; // Exit if container not found
          }

          const labelRect = labelRef.current.getBoundingClientRect();
          const containerRect = streetViewElement.getBoundingClientRect();

          // Calculate position relative to the street-view container's top-left corner
          // Bubble top edge relative to container top
          const bubbleTop = labelRect.top - containerRect.top;
          // Bubble horizontal center relative to container left
          const bubbleLeft = labelRect.left - containerRect.left + labelRect.width / 2;

          const newPosition = {
             top: `${bubbleTop}px`, // Position based on label's top
             left: `${bubbleLeft}px`, // Position based on label's horizontal center
             // Use transform to shift the bubble UP (above the label) and center it horizontally
             transform: 'translate(-50%, calc(-100% - 10px))', // -50% for horizontal center, -100% to move up by own height, -10px for gap
          };

          // Update state only if component is still mounted
          if (isMounted) {
              setSpeechBubbleState({
                content: thought,
                visible: true,
                position: newPosition
              });
          }
        });

      } else {
        // Index out of bounds or ref array mismatch
        console.warn("Homeowner index invalid or ref mismatch:", homeownerIndex);
        setSpeechBubbleState(prev => ({ ...prev, content: null, visible: false }));
      }
    } else {
      // Hide bubble if no thought or no current homeowner
      setSpeechBubbleState(prev => ({ ...prev, content: null, visible: false }));
    }

    // Cleanup function to set isMounted to false when component unmounts
    return () => {
        isMounted = false;
    };
  // Dependencies: update when the homeowner ID, their thought, or the list of homeowners changes.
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
        labelRef: houseLabelRefs.current[index] // Pass the corresponding ref
      })
    ),
    // Render the single SpeechBubble component, positioned absolutely relative to .street-view
    React.createElement(SpeechBubble, {
      content: speechBubbleState.content,
      position: speechBubbleState.position,
      visible: speechBubbleState.visible
    })
  );
};

export default StreetView;