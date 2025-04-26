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

  useEffect(() => {
    const currentHomeownerId = gameState.currentTurn.homeowner?.id;

    if (gameState.currentPhase === 'CUSTOMIZATION' && currentHomeownerId && !gameState.currentTurn.action) {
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

          setGameState(prevState => {
            if (prevState.currentPhase !== 'CUSTOMIZATION' || prevState.currentTurn.homeowner?.id !== currentHomeownerId) {
              console.warn("GameStateProvider: State changed before thought could be set. Aborting thought/action update.", {
                  currentPhase: prevState.currentPhase,
                  turnHomeownerId: prevState.currentTurn.homeowner?.id,
                  expectedHomeownerId: currentHomeownerId
              });
              return prevState;
            }

            const updatedHomeowners = [...prevState.homeowners];
            const index = updatedHomeowners.findIndex(h => h.id === currentHomeownerId);
            let updatedCurrentHomeownerInTurn = null;

            if (index !== -1) {
                updatedHomeowners[index] = { ...updatedHomeowners[index], currentThought: thought };
                updatedCurrentHomeownerInTurn = updatedHomeowners[index];
            }

            return {
                ...prevState,
                homeowners: updatedHomeowners,
                currentTurn: {
                    ...prevState.currentTurn,
                    action: action,
                    homeowner: updatedCurrentHomeownerInTurn || prevState.currentTurn.homeowner
                }
            };

          });

        } catch (error) {
          console.error("Error generating homeowner thought:", error);
          setGameState(prevState => {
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

    return () => {
        if (currentHomeownerId) {
            setGameState(prevState => {
                if (prevState.currentTurn.homeowner?.id !== currentHomeownerId) {
                    return prevState;
                }
                const updatedHomeowners = prevState.homeowners.map(h =>
                    h.id === currentHomeownerId ? { ...h, currentThought: null } : h
                );
                const updatedTurnHomeowner = prevState.currentTurn.homeowner ? { ...prevState.currentTurn.homeowner, currentThought: null } : null;

                return {
                    ...prevState,
                    homeowners: updatedHomeowners,
                    currentTurn: {
                        ...prevState.currentTurn,
                        homeowner: updatedTurnHomeowner
                    }
                };
            });
        }
    };
  }, [gameState.currentPhase, gameState.currentTurn.homeowner?.id, gameState.currentTurn.action]);

  const advanceToNextTurn = useCallback(() => {
    setGameState(prevState => handleNextTurn(prevState));
  }, [handleNextTurn]);

  const advancePhase = useCallback(async () => {
    setGameState(prevState => handleAdvancePhase(prevState));
  }, [handleAdvancePhase]);

  const supportArgument = useCallback((homeownerId, influenceAmount) => {
    setGameState(prevState => handleSupportArgument(prevState, homeownerId, influenceAmount));
  }, [handleSupportArgument]);

  const influenceVote = useCallback((homeownerId, optionId, influenceAmount) => {
    setGameState(prevState => handleInfluenceVote(prevState, homeownerId, optionId, influenceAmount));
  }, [handleInfluenceVote]);

  const submitSuggestion = useCallback(({ content, influenceAmount, isAnonymous }) => {
    setGameState(prevState => handleSubmitSuggestion(prevState, { content, influenceAmount, isAnonymous }));
  }, [handleSubmitSuggestion]);

  const value = {
    gameState,
    initializeGame,
    startGame,
    advancePhase,
    advanceToNextTurn,
    supportArgument,
    influenceVote,
    submitSuggestion
  };

  return React.createElement(
    GameStateContext.Provider,
    { value },
    children
  );
};

export default GameStateProvider;