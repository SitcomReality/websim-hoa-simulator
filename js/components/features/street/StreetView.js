// No React import needed - use global React
const { useState, useEffect, useRef, createRef } = React; // Import necessary hooks
import { useGameState } from '../../../core/GameStateProvider.js'; // Import GameState hook
import House from './House.js';

const StreetView = ({ houses, onShowHomeownerDetails, onUpdateSpeechBubble }) => {
  const { gameState } = useGameState(); // Access game state
  const [debugMessage, setDebugMessage] = useState('StreetView Initialized'); // For debugging

  // Create refs for each house label
  const houseLabelRefs = useRef([]);
  // Update refs when houses change
  useEffect(() => {
    houseLabelRefs.current = houses.map(
      (_, i) => houseLabelRefs.current[i] ?? createRef()
    );
  }, [houses.length]);

  // Effect to update speech bubble based on current turn
  useEffect(() => {
    // console.log("StreetView: useEffect triggered. Checking for thought..."); // Log 1: Effect start
    // Get the homeowner object directly from currentTurn
    const currentHomeowner = gameState.currentTurn?.homeowner;
    // Get the thought from this object
    const currentThought = currentHomeowner?.currentThought;

    // For debugging
    const debugMsg = `SV useEffect: Homeowner: ${currentHomeowner?.name || 'none'}, Thought: ${currentThought || 'none'}`;
    // console.log(debugMsg); // Log 2: Current state
    setDebugMessage(debugMsg);

    // If no homeowner or no thought, hide the bubble
    if (!currentHomeowner || !currentThought) {
      // console.log("StreetView: No current thought or homeowner. Hiding bubble."); // Log 3a: Hiding bubble
      onUpdateSpeechBubble({
        content: null,
        visible: false,
        position: { top: 0, left: 0 }
      });
      return;
    }

    // Find the index of the current homeowner in the *houses* prop array to find the correct ref
    // We use `houses` prop here because the refs array is tied to it.
    const homeownerIndex = houses.findIndex(h => h.id === currentHomeowner.house.id);

    // Ensure we have a valid index and ref
    if (homeownerIndex < 0 || !houseLabelRefs.current[homeownerIndex]?.current) {
      console.warn("StreetView: Invalid homeowner index or missing ref. Index:", homeownerIndex, "Ref available:", !!houseLabelRefs.current[homeownerIndex]?.current); // Log 3b: Missing ref
      onUpdateSpeechBubble({
        content: null,
        visible: false,
        position: { top: 0, left: 0 }
      });
      return;
    }

    // Get the label element for positioning
    const labelElement = houseLabelRefs.current[homeownerIndex].current;

    // Get container for relative positioning
    const container = document.querySelector('.street-view-container');
    if (!labelElement || !container) {
      console.warn("StreetView: Missing elements for positioning.", { labelElement, container }); // Log 3c: Missing elements
      return;
    }

    // Get positions
    const labelRect = labelElement.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();

    // Position bubble above the label
    // Ensure bubble doesn't go too high (off-screen)
    const bubbleTopOffset = 10; // Space between label and bubble bottom
    const bubbleTopRaw = labelRect.top - containerRect.top - bubbleTopOffset;
    // Min top position (e.g., 10px from container top)
    const minTop = 10;
    const bubbleTop = Math.max(minTop, bubbleTopRaw);

    const bubbleLeft = labelRect.left - containerRect.left + (labelRect.width / 2);

    const bubbleState = {
      content: currentThought,
      visible: true,
      position: {
        top: `${bubbleTop}px`,
        left: `${bubbleLeft}px`,
        // Use translate to center horizontally *and* position above the anchor point
        transform: 'translate(-50%, -100%)',
        maxWidth: '300px', // Allow wider bubbles
        zIndex: 100, // Ensure it's above other elements
      }
    };

    // console.log("StreetView: Calculated bubble state. Calling onUpdateSpeechBubble:", bubbleState); // Log 4: Calling callback
    // Update bubble state
    onUpdateSpeechBubble(bubbleState);

  }, [
    // Depend specifically on the ID and the thought content from currentTurn.homeowner
    gameState.currentTurn?.homeowner?.id,
    gameState.currentTurn?.homeowner?.currentThought,
    onUpdateSpeechBubble,
    houses // Keep dependency on houses array to ensure refs are up-to-date
  ]);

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
        labelRef: houseLabelRefs.current[index] // Pass the correct ref
      })
    )
    // Debug element (Uncomment for debugging)
    /*,
    React.createElement('div', {
      style: {
        position: 'absolute',
        top: '5px',
        left: '5px',
        background: 'rgba(0,0,0,0.5)',
        color: 'white',
        padding: '5px',
        zIndex: 999,
        fontSize: '10px'
      }
    }, debugMessage)*/
  );
};

export default StreetView;