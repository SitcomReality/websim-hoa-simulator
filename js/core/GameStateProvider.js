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
            // And we are still in the CUSTOMIZATION phase
            if (prevState.currentPhase !== 'CUSTOMIZATION' || prevState.currentTurn.homeowner?.id !== gameState.currentTurn.homeowner.id) {
              console.warn("GameStateProvider: State changed before thought could be set. Aborting thought update.", { currentPhase: prevState.currentPhase, turnHomeownerId: prevState.currentTurn.homeowner?.id, expectedHomeownerId: gameState.currentTurn.homeowner.id });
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
    // Cleanup function to clear thought if component unmounts or phase changes
    return () => {
        setGameState(prevState => {
            if (prevState.currentTurn.homeowner) {
                const updatedHomeowners = prevState.homeowners.map(h =>
                    h.id === prevState.currentTurn.homeowner.id ? { ...h, currentThought: null } : h
                );
                return { ...prevState, homeowners: updatedHomeowners };
            }
            return prevState;
        });
    };
  }, [gameState.currentPhase, gameState.currentTurn.homeowner?.id]); // Rerun when homeowner ID changes or phase changes

  // Apply house customization changes when advancing turn
  const advanceToNextTurn = useCallback(() => {
    setGameState(prevState => {
      // Only advance turn during CUSTOMIZATION phase
      if (prevState.currentPhase !== 'CUSTOMIZATION') {
        return prevState;
      }

      const { homeowners, currentTurn, bylaws, currentDay } = prevState;
      const { homeowner: currentHomeownerObject, action } = currentTurn; // Rename to avoid confusion

      if (!currentHomeownerObject) {
        console.warn("advanceToNextTurn called with no current homeowner.");
        return prevState; // Safety check
      }

      // --- Apply action and update homeowner state ---
      let updatedHomeowners = [...homeowners];
      const currentIndex = updatedHomeowners.findIndex(h => h.id === currentHomeownerObject.id);
      let gossips = [...prevState.gossips]; // Start with existing gossips

      if (currentIndex !== -1) {
        let homeownerToUpdate = updatedHomeowners[currentIndex];

        // Apply house changes if an action was taken
        if (action && action.type !== 'SKIP') {
            const updatedHouse = applyHouseAction(homeownerToUpdate.house, action);
            homeownerToUpdate = { ...homeownerToUpdate, house: updatedHouse };

            // Update the homeowner's goals progress
            homeownerToUpdate = updateGoalProgress(
              homeownerToUpdate,
              action,
              updatedHomeowners // Pass the array reference before modification
            );

            // Add gossip about the action
            gossips.push({
              day: currentDay,
              time: 'Customization',
              content: action.description
            });

            // Add gossip about bylaw violation if applicable
            if (action.violatesBylaw) {
              const violatedBylaw = bylaws.find(b => b.id === action.violatesBylaw);
              gossips.push({
                day: currentDay,
                time: 'Violation',
                content: `${currentHomeownerObject.name} may have violated bylaw §${violatedBylaw?.id || 'unknown'}: "${violatedBylaw?.text || 'details missing'}".`
              });
            }

        } else if (action && action.type === 'SKIP') {
           // Add gossip about skipping turn
           gossips.push({
             day: currentDay,
             time: 'Customization',
             content: `${currentHomeownerObject.name} decided not to make any changes today.`
           });
        }

        // **Clear the current thought from the homeowner object in the array**
        homeownerToUpdate = { ...homeownerToUpdate, currentThought: null };

        // Replace the homeowner in the array
        updatedHomeowners[currentIndex] = homeownerToUpdate;
      } else {
          console.warn("Current homeowner not found in array during advanceToNextTurn:", currentHomeownerObject.id);
      }

      // --- Determine if it's the last turn or move to next ---
      const isLastHomeownerTurn = currentIndex === updatedHomeowners.length - 1;

      if (isLastHomeownerTurn) {
        // --- Transition to DEBATE phase ---
        console.log("Last homeowner finished. Advancing to DEBATE phase.");
        gossips.push({
          day: currentDay,
          time: 'Afternoon',
          content: `All homeowners have finished customizing. The HOA debate begins!`
        });
        return {
          ...prevState,
          homeowners: updatedHomeowners, // Use the updated array
          currentPhase: 'DEBATE',
          currentTurn: { // Reset turn state
              homeowner: null,
              number: 0,
              action: null,
          },
          currentDebate: { // Set up debate
            topic: 'Today\'s property changes',
            messages: [], // Start with empty messages
            currentSpeaker: updatedHomeowners[0].id, // Start debate with first homeowner
          },
          gossips // Include updated gossips
        };

      } else {
        // --- Move to the next homeowner's turn ---
        const nextIndex = currentIndex + 1;
        const nextHomeowner = updatedHomeowners[nextIndex]; // Get the object from the updated array
        const nextTurnNumber = currentTurn.number + 1;

        // Add gossip about the next homeowner's turn
        gossips.push({
          day: currentDay,
          time: 'Afternoon',
          content: `${nextHomeowner.name}'s turn to customize their property.`
        });

        console.log(`Advancing to turn ${nextTurnNumber} for ${nextHomeowner.name}`);
        return {
          ...prevState,
          homeowners: updatedHomeowners, // Use the updated array
          currentTurn: {
            homeowner: nextHomeowner, // Use the object from the updated array
            number: nextTurnNumber,
            action: null, // Reset action for the next homeowner
          },
          gossips // Include updated gossips
        };
      }
    });
  }, []); // No dependencies needed as it reads from prevState

  const advancePhase = useCallback(async () => { // Use React.useCallback
    setGameState(prevState => {
      const { currentPhase, currentDay, homeowners, hallOfFame } = prevState;
      switch (currentPhase) {
        // Removed 'CUSTOMIZATION' case, as it's handled by advanceToNextTurn now
        case 'DEBATE':
          console.log("Advancing from DEBATE to VOTING");
          return {
            ...prevState,
            currentPhase: 'VOTING',
            currentDebate: { // Clear debate state
                ...prevState.currentDebate,
                currentSpeaker: null,
            },
            currentVoting: { // Set up voting
              topic: 'Should we enforce the bylaws on today\'s changes?',
              options: [
                { id: '1', text: 'Yes, enforce bylaws strictly' },
                { id: '2', text: 'No, allow exceptions this time' },
                { id: '3', text: 'Create a new bylaw to address this issue' }
              ],
              votes: [] // Start with empty votes
            },
            gossips: [
                ...prevState.gossips,
                {
                    day: currentDay,
                    time: 'Evening',
                    content: `The debate has concluded. Voting on bylaw enforcement begins.`
                }
            ]
          };
        case 'VOTING':
          console.log("Advancing from VOTING to next day's CUSTOMIZATION");
          // --- End of Day Logic ---
          // Check for any homeowners who have completed all goals
          const completedHomeowners = homeowners.filter(h =>
            h.persistentGoals.every(g => g.completed) &&
            h.flexibleGoals.every(g => g.completed)
          );

          // Add completed homeowners to hall of fame
          const updatedHallOfFame = [...hallOfFame];
          let updatedHomeownersVoting = [...homeowners]; // Start with current homeowners

          completedHomeowners.forEach(h => {
            if (!updatedHallOfFame.some(fame => fame.id === h.id)) { // Prevent duplicates
                updatedHallOfFame.push({
                  id: h.id,
                  name: h.name,
                  portrait: h.portrait,
                  completedDay: currentDay
                });
            }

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
          const firstHomeownerNextDay = updatedHomeownersVoting[0]; // Get the potentially updated first homeowner

          return {
            ...prevState,
            currentDay: nextDay,
            currentPhase: 'CUSTOMIZATION',
            playerInfluence: prevState.playerInfluence + 5, // Gain influence overnight
            currentTurn: { // Start next day's customization
              homeowner: firstHomeownerNextDay,
              number: 1,
              action: null,
            },
            homeowners: updatedHomeownersVoting, // Use updated homeowners
            hallOfFame: updatedHallOfFame,
            currentVoting: { // Reset voting state
                ...prevState.currentVoting,
                votes: [],
                options: [],
                topic: ''
            },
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
              },
              {
                day: nextDay,
                time: 'Morning',
                content: `${firstHomeownerNextDay.name}'s turn to customize their property.`
              }
            ]
          };
        default:
          console.warn(`AdvancePhase called during unexpected phase: ${currentPhase}`);
          return prevState;
      }
    });
  }, []); // Ensure useCallback has dependencies if needed

  const supportArgument = useCallback((homeownerId, influenceAmount) => { // Use React.useCallback
    setGameState(prevState => {
      if (prevState.currentPhase !== 'DEBATE') return prevState;
      if (prevState.playerInfluence < influenceAmount) {
        // Add gossip about lack of influence?
        return prevState;
      }
      // Find the *last* message from the specified homeowner in the current debate
      const messages = [...prevState.currentDebate.messages];
      let messageIndex = -1;
      for (let i = messages.length - 1; i >= 0; i--) {
          if (messages[i].homeownerId === homeownerId) {
              messageIndex = i;
              break;
          }
      }

      if (messageIndex === -1) {
          console.warn("Could not find message from homeowner", homeownerId, "to support.");
          return prevState; // No message from this speaker yet or homeownerId mismatch
      }

      messages[messageIndex] = {
        ...messages[messageIndex],
        supportedBy: [ // Overwrite previous support for this message? Or add? Let's add for now.
          ...(messages[messageIndex].supportedBy || []),
          { influenceAmount } // Store amount used for potential display later
        ]
      };

      const supportedHomeowner = prevState.homeowners.find(h => h.id === homeownerId);
      return {
        ...prevState,
        playerInfluence: prevState.playerInfluence - influenceAmount,
        playerCredibility: prevState.playerCredibility + 1, // Small credibility boost
        currentDebate: {
          ...prevState.currentDebate,
          messages
        },
        gossips: [
          ...prevState.gossips,
          {
            day: prevState.currentDay,
            time: 'Debate', // Changed time for clarity
            content: `You supported ${supportedHomeowner?.name || 'Unknown'}'s argument with ${influenceAmount} influence.`
          }
        ]
      };
    });
  }, []); // Ensure useCallback has dependencies if needed

  const influenceVote = useCallback((homeownerId, optionId, influenceAmount) => { // Use React.useCallback
    setGameState(prevState => {
       if (prevState.currentPhase !== 'VOTING') return prevState;
       if (prevState.playerInfluence < influenceAmount) {
         // Add gossip about lack of influence?
         return prevState;
       }
       const homeowner = prevState.homeowners.find(h => h.id === homeownerId);
       const option = prevState.currentVoting.options.find(o => o.id === optionId);
       if (!homeowner || !option) {
         console.warn("Could not find homeowner or option for influence vote:", { homeownerId, optionId });
         return prevState;
       }
       const votes = [...prevState.currentVoting.votes];
       const existingVoteIndex = votes.findIndex(v => v.homeownerId === homeownerId);
       if (existingVoteIndex !== -1) {
         votes.splice(existingVoteIndex, 1); // Remove previous vote if influencing again
       }
       votes.push({
         homeownerId,
         optionId,
         influencedBy: true
       });
       return {
         ...prevState,
         playerInfluence: prevState.playerInfluence - influenceAmount,
         playerCredibility: prevState.playerCredibility + 2, // Bigger credibility boost for successful influence
         currentVoting: {
           ...prevState.currentVoting,
           votes
         },
         gossips: [
           ...prevState.gossips,
           {
             day: prevState.currentDay,
             time: 'Voting', // Changed time for clarity
             content: `You influenced ${homeowner.name} to vote for "${option.text}" with ${influenceAmount} influence.`
           }
         ]
       };
     });
  }, []); // Ensure useCallback has dependencies if needed

  const submitSuggestion = useCallback(({ content, influenceAmount, isAnonymous }) => { // Use React.useCallback
    setGameState(prevState => {
      if (prevState.playerInfluence < influenceAmount) {
        // Add gossip about lack of influence?
        return prevState;
      }
      return {
        ...prevState,
        playerInfluence: prevState.playerInfluence - influenceAmount,
        playerCredibility: prevState.playerCredibility + (isAnonymous ? 0 : 2), // Credibility boost only if not anonymous
        gossips: [
          ...prevState.gossips,
          {
            day: prevState.currentDay,
            time: 'Suggestion Box',
            content: `${isAnonymous ? 'An anonymous resident' : 'You'} suggested: "${content}" (Cost: ${influenceAmount} influence)`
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