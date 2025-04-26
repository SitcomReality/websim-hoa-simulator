const { useState, useEffect, useRef, createRef } = React; // Import necessary hooks
import { useGameState } from '../../../core/GameStateProvider.js'; // Import GameState hook
import House from './House.js';

const BUBBLE_MAX_WIDTH = 300; // Sync with CSS max-width
const CONTAINER_PADDING = 10; // Margin from container edges

const StreetView = ({ houses, onShowHomeownerDetails, onUpdateSpeechBubble }) => {
  const { gameState } = useGameState(); // Access game state
  const [debugMessage, setDebugMessage] = useState('StreetView Initialized'); // For debugging
  const containerRef = useRef(null); // Ref for the street view container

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
    const currentHomeowner = gameState.currentTurn?.homeowner;
    const currentThought = currentHomeowner?.currentThought;

    const debugMsg = `SV useEffect: Homeowner: ${currentHomeowner?.name || 'none'}, Thought: ${currentThought || 'none'}`;
    setDebugMessage(debugMsg);

    if (!currentHomeowner || !currentThought || !containerRef.current) {
      onUpdateSpeechBubble({
        content: null,
        visible: false,
        position: { top: 0, left: 0 }
      });
      return;
    }

    const homeownerIndex = houses.findIndex(h => h.id === currentHomeowner.house.id);

    if (homeownerIndex < 0 || !houseLabelRefs.current[homeownerIndex]?.current) {
      console.warn("StreetView: Invalid homeowner index or missing ref. Index:", homeownerIndex, "Ref available:", !!houseLabelRefs.current[homeownerIndex]?.current);
      onUpdateSpeechBubble({
        content: null,
        visible: false,
        position: { top: 0, left: 0 }
      });
      return;
    }

    const labelElement = houseLabelRefs.current[homeownerIndex].current;
    const containerElement = containerRef.current; // Use the ref

    if (!labelElement || !containerElement) {
      console.warn("StreetView: Missing elements for positioning.", { labelElement, containerElement });
      return;
    }

    const labelRect = labelElement.getBoundingClientRect();
    const containerRect = containerElement.getBoundingClientRect();

    // Calculate initial positions relative to the container
    const bubbleTopOffset = 10;
    const initialTop = labelRect.top - containerRect.top - bubbleTopOffset;
    const initialLeft = labelRect.left - containerRect.left + (labelRect.width / 2);

    // Adjust top position to prevent going off-screen
    const minTop = CONTAINER_PADDING;
    let finalTop = Math.max(minTop, initialTop);

    // Adjust left position to stay within container bounds
    const bubbleHalfWidth = BUBBLE_MAX_WIDTH / 2;
    const minLeft = bubbleHalfWidth + CONTAINER_PADDING;
    const maxLeft = containerRect.width - bubbleHalfWidth - CONTAINER_PADDING;

    let finalLeft = initialLeft;
    if (initialLeft < minLeft) {
        finalLeft = minLeft;
    } else if (initialLeft > maxLeft) {
        finalLeft = maxLeft;
    }

    // Ensure the bubble is centered via transform, regardless of edge clamping
    const bubbleState = {
      content: currentThought,
      visible: true,
      position: {
        top: `${finalTop}px`,
        left: `${finalLeft}px`,
        // Use translate to center horizontally *and* position above the anchor point
        transform: 'translate(-50%, -100%)',
        maxWidth: `${BUBBLE_MAX_WIDTH}px`, // Ensure CSS and JS values match
        zIndex: 100,
      }
    };

    onUpdateSpeechBubble(bubbleState);

  }, [
    gameState.currentTurn?.homeowner?.id,
    gameState.currentTurn?.homeowner?.currentThought,
    onUpdateSpeechBubble,
    houses // Keep dependency on houses array to ensure refs are up-to-date
  ]);

  return React.createElement(
    // Add ref to the container div
    'div',
    { className: "street-view", ref: containerRef },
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