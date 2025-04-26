// No React import needed - use global React
// Destructure necessary hooks from global React
const { createContext, useContext, useState, useCallback, useEffect } = React;
import { generateHomeowners } from './generators/HomeownerGenerator.js';
import { generateBylaws } from './generators/BylawGenerator.js';
import { simulateDebate } from './managers/DebateManager.js';
import { processVoting } from './managers/VotingManager.js';
import { simulateHouseCustomization } from './managers/HouseCustomizationManager.js';
import { addGossip } from './managers/GossipManager.js';
import { determineHomeownerAction } from './managers/HomeownerActionManager.js';
import { applyHouseAction, updateGoalProgress } from './utils/HouseUpdateUtils.js';
import { generateHomeownerThought } from './managers/homeowner-actions/ThoughtGenerator.js';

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

  // When current turn homeowner changes, determine their action
  useEffect(() => {
    if (gameState.currentPhase === 'CUSTOMIZATION' && gameState.currentTurn.homeowner && !gameState.currentTurn.action) {
      console.log("GameStateProvider: Determining action for homeowner:", gameState.currentTurn.homeowner.name);

      const action = determineHomeownerAction(
        gameState.currentTurn.homeowner,
        gameState.bylaws,
        gameState.homeowners
      );

      // Generate a thought for the homeowner
      const generateAndSetThought = async () => {
        try {
          console.log("GameStateProvider: Generating thought for action:", action?.type);
          const thought = await generateHomeownerThought(
            gameState.currentTurn.homeowner,
            action,
            gameState.bylaws
          );
          console.log("GameStateProvider: Generated thought:", thought);

          // Update homeowner with their thought - **CRITICAL FIX**
          setGameState(prevState => {
            // Ensure we only proceed if the current turn homeowner is still the same
            if (prevState.currentTurn.homeowner?.id !== gameState.currentTurn.homeowner.id) {
              console.warn("GameStateProvider: Homeowner changed before thought could be set. Aborting thought update.");
              return prevState;
            }

            const updatedHomeowners = [...prevState.homeowners];
            const index = updatedHomeowners.findIndex(h => h.id === prevState.currentTurn.homeowner.id);
            let updatedCurrentHomeownerInTurn = null;

            if (index !== -1) {
              // Create the updated homeowner object WITH the thought
              const updatedHomeownerInArray = {
                ...updatedHomeowners[index], // Start with existing data in the array
                currentThought: thought // Add the new thought
              };
              // Put the updated object back into the array
              updatedHomeowners[index] = updatedHomeownerInArray;
              // Also prepare the updated object for currentTurn.homeowner
              updatedCurrentHomeownerInTurn = updatedHomeownerInArray;
            }

            // Return the updated state, including the updated currentTurn.homeowner
            return {
              ...prevState,
              homeowners: updatedHomeowners,
              currentTurn: {
                ...prevState.currentTurn,
                action: action,
                // *** Update currentTurn.homeowner to reference the object with the thought ***
                homeowner: updatedCurrentHomeownerInTurn || prevState.currentTurn.homeowner
              }
            };
          });
        } catch (error) {
          console.error("Error generating homeowner thought:", error);
          // If thought generation fails, still update the action
          setGameState(prevState => ({
            ...prevState,
            currentTurn: {
              ...prevState.currentTurn,
              action: action
            }
          }));
        }
      };

      generateAndSetThought();
    }
  }, [gameState.currentPhase, gameState.currentTurn.homeowner?.id]); // Rerun when homeowner ID changes

  // Apply house customization changes when advancing turn
  const advanceToNextTurn = useCallback(() => {
    setGameState(prevState => {
      // Only advance turn during CUSTOMIZATION phase
      if (prevState.currentPhase !== 'CUSTOMIZATION') {
        return prevState;
      }

      const { homeowners, currentTurn, bylaws } = prevState;
      const { homeowner: currentHomeownerObject, action } = currentTurn; // Rename to avoid confusion

      if (!currentHomeownerObject) {
        return prevState; // Safety check
      }

      // Apply the action to update the house (if not a SKIP action)
      const updatedHomeowners = [...homeowners];
      const homeownerIndex = updatedHomeowners.findIndex(h => h.id === currentHomeownerObject.id);

      if (homeownerIndex !== -1) {
        let homeownerToUpdate = updatedHomeowners[homeownerIndex];

        // Apply house changes if an action was taken
        if (action && action.type !== 'SKIP') {
            const updatedHouse = applyHouseAction(homeownerToUpdate.house, action);
            homeownerToUpdate = { ...homeownerToUpdate, house: updatedHouse };

            // Update the homeowner's goals progress
            homeownerToUpdate = updateGoalProgress(
              homeownerToUpdate,
              action,
              updatedHomeowners
            );
        }

        // **Clear the current thought from the homeowner object in the array**
        homeownerToUpdate = { ...homeownerToUpdate, currentThought: null };

        // Replace the homeowner in the array
        updatedHomeowners[homeownerIndex] = homeownerToUpdate;

      }

      // Find the index of the current homeowner
      const currentIndex = homeowners.findIndex(h => h.id === currentTurn.homeowner.id);

      // Get the next homeowner (or go back to the first if we're at the end)
      const nextIndex = (currentIndex + 1) % homeowners.length;
      // Get the *potentially* updated homeowner object from the array for the next turn
      const nextHomeowner = updatedHomeowners[nextIndex];

      // Determine if this completes a full rotation of turns
      const isLastHomeowner = nextIndex === 0;
      const nextTurnNumber = isLastHomeowner ? 1 : currentTurn.number + 1;

      // Add gossip about the action and turn change
      const gossips = [...prevState.gossips];

      // Add gossip about the action if one was taken
      if (action && action.type !== 'SKIP') {
        gossips.push({
          day: prevState.currentDay,
          time: 'Customization',
          content: action.description
        });

        // Add gossip about bylaw violation if applicable
        if (action.violatesBylaw) {
          const violatedBylaw = bylaws.find(b => b.id === action.violatesBylaw);
          gossips.push({
            day: prevState.currentDay,
            time: 'Violation',
            content: `${currentHomeownerObject.name} may have violated bylaw §${violatedBylaw?.id || 'unknown'}: "${violatedBylaw?.text || 'details missing'}".`
          });
        }
      } else if (action && action.type === 'SKIP') {
        gossips.push({
          day: prevState.currentDay,
          time: 'Customization',
          content: `${currentHomeownerObject.name} decided not to make any changes today.`
        });
      }

      // Add gossip about the next homeowner's turn
      gossips.push({
        day: prevState.currentDay,
        time: 'Afternoon',
        content: `${nextHomeowner.name}'s turn to customize their property.`
      });

      return {
        ...prevState,
        homeowners: updatedHomeowners,
        currentTurn: {
          homeowner: nextHomeowner, // Use the object from the updated array
          number: nextTurnNumber,
          action: null, // Reset action for the next homeowner
        },
        gossips
      };
    });
  }, []);

  const advancePhase = useCallback(async () => { // Use React.useCallback
    setGameState(prevState => {
      const { currentPhase, currentDay, homeowners } = prevState;
      switch (currentPhase) {
        case 'CUSTOMIZATION':
          // Clear any lingering thought from the last homeowner of the customization phase
          const updatedHomeownersCustomization = prevState.homeowners.map(h => ({
            ...h,
            currentThought: null
          }));
          return {
            ...prevState,
            homeowners: updatedHomeownersCustomization,
            currentPhase: 'DEBATE',
            currentDebate: {
              topic: 'Today\'s property changes',
              messages: [],
              currentSpeaker: homeowners[0].id,
            }
          };
        case 'DEBATE':
          return {
            ...prevState,
            currentPhase: 'VOTING',
            currentVoting: {
              topic: 'Should we enforce the bylaws on today\'s changes?',
              options: [
                { id: '1', text: 'Yes, enforce bylaws strictly' },
                { id: '2', text: 'No, allow exceptions this time' },
                { id: '3', text: 'Create a new bylaw to address this issue' }
              ],
              votes: []
            }
          };
        case 'VOTING':
          // Check for any homeowners who have completed all goals
          const completedHomeowners = homeowners.filter(h =>
            h.persistentGoals.every(g => g.completed) &&
            h.flexibleGoals.every(g => g.completed)
          );

          // Add completed homeowners to hall of fame
          const updatedHallOfFame = [...prevState.hallOfFame];
          const updatedHomeownersVoting = [...homeowners];

          completedHomeowners.forEach(h => {
            updatedHallOfFame.push({
              id: h.id,
              name: h.name,
              portrait: h.portrait,
              completedDay: currentDay
            });

            // In a real implementation, would generate a new homeowner to replace them
            // For now, just reset their goals
            const index = updatedHomeownersVoting.findIndex(homeowner => homeowner.id === h.id);
            if (index !== -1) {
              updatedHomeownersVoting[index] = {
                ...updatedHomeownersVoting[index],
                persistentGoals: updatedHomeownersVoting[index].persistentGoals.map(g => ({
                  ...g,
                  completed: false,
                  progress: 0
                })),
                flexibleGoals: updatedHomeownersVoting[index].flexibleGoals.map(g => ({
                  ...g,
                  completed: false,
                  progress: 0
                }))
              };
            }
          });

          const nextDay = currentDay + 1;
          return {
            ...prevState,
            currentDay: nextDay,
            currentPhase: 'CUSTOMIZATION',
            playerInfluence: prevState.playerInfluence + 5,
            currentTurn: {
              homeowner: updatedHomeownersVoting[0], // Start next day with first homeowner
              number: 1,
              action: null,
            },
            homeowners: updatedHomeownersVoting,
            hallOfFame: updatedHallOfFame,
            gossips: [
              ...prevState.gossips,
              ...(completedHomeowners.map(h => ({
                day: currentDay,
                time: 'Evening',
                content: `${h.name} has completed all their goals and been added to the HOA Hall of Fame!`
              }))),
              {
                day: nextDay,
                time: 'Morning',
                content: `Day ${nextDay} begins. The sun rises over the neighborhood.`
              }
            ]
          };
        default:
          return prevState;
      }
    });
  }, []); // Ensure useCallback has dependencies if needed

  const supportArgument = useCallback((homeownerId, influenceAmount) => { // Use React.useCallback
    setGameState(prevState => {
      if (prevState.playerInfluence < influenceAmount) {
        return prevState;
      }
      const messages = [...prevState.currentDebate.messages];
      const messageIndex = messages.findIndex(m => m.homeownerId === homeownerId);
      if (messageIndex === -1) {
        return prevState;
      }
      messages[messageIndex] = {
        ...messages[messageIndex],
        supportedBy: [
          ...(messages[messageIndex].supportedBy || []),
          { influenceAmount }
        ]
      };
      const supportedHomeowner = prevState.homeowners.find(h => h.id === homeownerId);
      return {
        ...prevState,
        playerInfluence: prevState.playerInfluence - influenceAmount,
        playerCredibility: prevState.playerCredibility + 1,
        currentDebate: {
          ...prevState.currentDebate,
          messages
        },
        gossips: [
          ...prevState.gossips,
          {
            day: prevState.currentDay,
            time: 'During debate',
            content: `You supported ${supportedHomeowner?.name || 'Unknown'}'s argument with ${influenceAmount} influence.`
          }
        ]
      };
    });
  }, []); // Ensure useCallback has dependencies if needed

  const influenceVote = useCallback((homeownerId, optionId, influenceAmount) => { // Use React.useCallback
    setGameState(prevState => {
      if (prevState.playerInfluence < influenceAmount) {
        return prevState;
      }
      const homeowner = prevState.homeowners.find(h => h.id === homeownerId);
      const option = prevState.currentVoting.options.find(o => o.id === optionId);
      if (!homeowner || !option) {
        return prevState;
      }
      const votes = [...prevState.currentVoting.votes];
      const existingVoteIndex = votes.findIndex(v => v.homeownerId === homeownerId);
      if (existingVoteIndex !== -1) {
        votes.splice(existingVoteIndex, 1);
      }
      votes.push({
        homeownerId,
        optionId,
        influencedBy: true
      });
      return {
        ...prevState,
        playerInfluence: prevState.playerInfluence - influenceAmount,
        playerCredibility: prevState.playerCredibility + 2,
        currentVoting: {
          ...prevState.currentVoting,
          votes
        },
        gossips: [
          ...prevState.gossips,
          {
            day: prevState.currentDay,
            time: 'During voting',
            content: `You influenced ${homeowner.name} to vote for "${option.text}" with ${influenceAmount} influence.`
          }
        ]
      };
    });
  }, []); // Ensure useCallback has dependencies if needed

  const submitSuggestion = useCallback(({ content, influenceAmount, isAnonymous }) => { // Use React.useCallback
    setGameState(prevState => {
      if (prevState.playerInfluence < influenceAmount) {
        return prevState;
      }
      return {
        ...prevState,
        playerInfluence: prevState.playerInfluence - influenceAmount,
        playerCredibility: prevState.playerCredibility + (isAnonymous ? 0 : 2),
        gossips: [
          ...prevState.gossips,
          {
            day: prevState.currentDay,
            time: 'Suggestion Box',
            content: `${isAnonymous ? 'An anonymous resident' : 'You'} suggested: "${content}"`
          }
        ]
      };
    });
  }, []); // Ensure useCallback has dependencies if needed

  const value = {
    gameState,
    initializeGame,
    startGame,
    advancePhase,
    advanceToNextTurn, // Add the new function to the context value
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