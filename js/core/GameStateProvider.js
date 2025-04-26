// No React import needed - use global React
// Destructure necessary hooks from global React
const { createContext, useContext, useState, useCallback, useEffect } = React;
import { generateHomeowners } from './generators/HomeownerGenerator.js';
import { generateBylaws } from './generators/BylawGenerator.js';
import { addGossip } from './managers/GossipManager.js';
import { determineHomeownerAction } from './managers/HomeownerActionManager.js';
import { generateHomeownerThought } from './managers/homeowner-actions/ThoughtGenerator.js';
import { handleSupportArgument, handleInfluenceVote, handleSubmitSuggestion } from './managers/GameActionsManager.js';
import { handleNextTurn, handleAdvancePhase } from './managers/PhaseManager.js';
import { advanceToNextSpeaker } from './managers/DebateManager.js'; // Import the new function

const GameStateContext = createContext(); // Use React.createContext

export const useGameState = () => useContext(GameStateContext); // Use React.useContext

const GameStateProvider = ({ children }) => {
  const [gameState, setGameState] = useState({ // Use React.useState
    isInitialized: false,
    currentDay: 1,
    currentPhase: 'SETUP',
    playerInfluence: 10,
    playerCredibility: 50,
    homeowners: [],
    bylaws: [],
    gossips: [],
    currentTurn: {
      homeowner: null,
      number: 0,
      action: null,
    },
    currentDebate: {
      topic: '',
      messages: [],
      currentSpeaker: null,
    },
    currentVoting: {
      topic: '',
      options: [],
      votes: [],
    },
    hallOfFame: [],
  });

  const initializeGame = async () => {
    setGameState(prevState => ({
      ...prevState,
      isInitialized: false,
    }));
    return true;
  };

  const startGame = async (numberOfHomes) => {
    const initialBylaws = await generateBylaws();
    const initialHomeowners = await generateHomeowners(numberOfHomes);

    setGameState(prevState => ({
      ...prevState,
      isInitialized: true,
      currentDay: 1,
      currentPhase: 'CUSTOMIZATION',
      playerInfluence: 10,
      playerCredibility: 50,
      homeowners: initialHomeowners,
      bylaws: initialBylaws,
      gossips: [
        {
          day: 1,
          time: 'Morning',
          content: 'Welcome to the neighborhood! The HOA is now in session.',
        },
        {
          day: 1,
          time: 'Morning',
          content: `${initialHomeowners[0].name}'s turn to customize their property.`
        }
      ],
      currentTurn: {
        homeowner: initialHomeowners[0],
        number: 1,
        action: null,
      },
    }));

    return true;
  };

  // Effect to determine action and generate thought when a new homeowner's turn starts
  useEffect(() => {
    const currentHomeownerId = gameState.currentTurn.homeowner?.id;

    // Only run if it's the customization phase, there's a homeowner, and no action/thought has been set yet
    if (gameState.currentPhase === 'CUSTOMIZATION' && currentHomeownerId && !gameState.currentTurn.action && !gameState.currentTurn.homeowner?.currentThought) {
      console.log("GameStateProvider: Determining action for homeowner ID:", currentHomeownerId);

      const action = determineHomeownerAction(
        gameState.currentTurn.homeowner,
        gameState.bylaws,
        gameState.homeowners
      );

      const generateAndSetThought = async () => {
        try {
          console.log("GameStateProvider: Generating thought for action:", action?.type);
          const thought = await generateHomeownerThought(
            gameState.currentTurn.homeowner,
            action,
            gameState.bylaws
          );
          console.log("GameStateProvider: Generated thought:", thought);

          // Update state with both the action and the thought
          setGameState(prevState => {
            // Safety check: Ensure the state hasn't advanced past this homeowner's turn
            if (prevState.currentPhase !== 'CUSTOMIZATION' || prevState.currentTurn.homeowner?.id !== currentHomeownerId) {
              console.warn("GameStateProvider: State changed before thought could be set. Aborting thought/action update.", {
                  currentPhase: prevState.currentPhase,
                  turnHomeownerId: prevState.currentTurn.homeowner?.id,
                  expectedHomeownerId: currentHomeownerId
              });
              return prevState; // Don't update if state is stale
            }

            // Find the homeowner in the main array and update their thought
            const updatedHomeowners = prevState.homeowners.map(h =>
              h.id === currentHomeownerId ? { ...h, currentThought: thought } : h
            );
            // Ensure the homeowner object within currentTurn also gets the thought
            const updatedTurnHomeowner = updatedHomeowners.find(h => h.id === currentHomeownerId);

            return {
                ...prevState,
                homeowners: updatedHomeowners, // Update the main list
                currentTurn: {
                    ...prevState.currentTurn,
                    action: action, // Set the determined action
                    homeowner: updatedTurnHomeowner // Update the homeowner ref in currentTurn
                }
            };
          });

        } catch (error) {
          console.error("Error generating homeowner thought:", error);
          // If thought generation fails, still set the action
          setGameState(prevState => {
             // Safety check
             if (prevState.currentPhase !== 'CUSTOMIZATION' || prevState.currentTurn.homeowner?.id !== currentHomeownerId) {
                console.warn("GameStateProvider: State changed before fallback action update. Aborting.");
                return prevState;
             }
             return {
                ...prevState,
                currentTurn: { ...prevState.currentTurn, action: action }
             };
          });
        }
      };

      generateAndSetThought();
    }
    // No cleanup function here - thought is cleared in handleNextTurn
  }, [gameState.currentPhase, gameState.currentTurn.homeowner?.id, gameState.currentTurn.action, gameState.currentTurn.homeowner?.currentThought]); // Add currentThought dependency

  const advanceToNextTurn = useCallback(() => {
    setGameState(prevState => handleNextTurn(prevState));
  }, [handleNextTurn]); // Ensure handleNextTurn is stable or included if needed

  const advancePhase = useCallback(async () => {
    setGameState(prevState => handleAdvancePhase(prevState));
  }, [handleAdvancePhase]); // Ensure handleAdvancePhase is stable or included if needed

  const supportArgument = useCallback((homeownerId, influenceAmount) => {
    setGameState(prevState => handleSupportArgument(prevState, homeownerId, influenceAmount));
  }, []); // Dependencies should include manager functions if they aren't stable

  const influenceVote = useCallback((homeownerId, optionId, influenceAmount) => {
    setGameState(prevState => handleInfluenceVote(prevState, homeownerId, optionId, influenceAmount));
  }, []); // Dependencies should include manager functions if they aren't stable

  const submitSuggestion = useCallback(({ content, influenceAmount, isAnonymous }) => {
    setGameState(prevState => handleSubmitSuggestion(prevState, { content, influenceAmount, isAnonymous }));
  }, []); // Dependencies should include manager functions if they aren't stable

  // New function to advance to the next speaker in the debate
  const nextSpeaker = useCallback(() => {
    setGameState(prevState => advanceToNextSpeaker(prevState));
  }, []);

  const value = {
    gameState,
    initializeGame,
    startGame,
    advancePhase,
    advanceToNextTurn,
    supportArgument,
    influenceVote,
    submitSuggestion,
    nextSpeaker // Add the new function to the context
  };

  return React.createElement(
    GameStateContext.Provider,
    { value },
    children
  );
};

export default GameStateProvider;