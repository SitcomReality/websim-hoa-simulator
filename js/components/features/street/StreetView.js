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
    console.log("StreetView: useEffect triggered. Checking for thought..."); // Log 1: Effect start
    // We need to check for the current homeowner on their turn
    const currentHomeowner = gameState.currentTurn?.homeowner;
    const currentThought = currentHomeowner?.currentThought;
    
    // For debugging
    const debugMsg = `SV useEffect: Homeowner: ${currentHomeowner?.name || 'none'}, Thought: ${currentThought || 'none'}`;
    console.log(debugMsg); // Log 2: Current state
    setDebugMessage(debugMsg);
    
    // If no homeowner or no thought, hide the bubble
    if (!currentHomeowner || !currentThought) {
      console.log("StreetView: No current thought or homeowner. Hiding bubble."); // Log 3a: Hiding bubble
      onUpdateSpeechBubble({ 
        content: null, 
        visible: false, 
        position: { top: 0, left: 0 } 
      });
      return;
    }
    
    // Find the index of the current homeowner in the array
    // Use gameState.homeowners directly as houses prop might not be updated yet
    const homeownerIndex = gameState.homeowners.findIndex(h => h.id === currentHomeowner.id);
    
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
    const bubbleTop = Math.max(20, labelRect.top - containerRect.top - 10); // Keep at least 20px from top
    const bubbleLeft = labelRect.left - containerRect.left + (labelRect.width / 2);
    
    const bubbleState = {
      content: currentThought,
      visible: true,
      position: {
        top: `${bubbleTop}px`,
        left: `${bubbleLeft}px`,
        transform: 'translate(-50%, -100%)', // Center horizontally and position above
        maxWidth: '300px', // Allow wider bubbles
        zIndex: 100, // Ensure it's above other elements
      }
    };
    
    console.log("StreetView: Calculated bubble state. Calling onUpdateSpeechBubble:", bubbleState); // Log 4: Calling callback
    // Update bubble state
    onUpdateSpeechBubble(bubbleState);
    
  }, [
    gameState.currentTurn?.homeowner?.id, 
    gameState.currentTurn?.homeowner?.currentThought,
    onUpdateSpeechBubble,
    gameState.homeowners // Add homeowners as dependency in case order changes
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
        labelRef: houseLabelRefs.current[index]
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