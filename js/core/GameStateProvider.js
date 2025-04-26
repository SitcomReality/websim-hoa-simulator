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
      console.log("Determining action for homeowner:", gameState.currentTurn.homeowner.name);
      
      const action = determineHomeownerAction(
        gameState.currentTurn.homeowner, 
        gameState.bylaws, 
        gameState.homeowners
      );
      
      // Generate a thought for the homeowner
      const generateAndSetThought = async () => {
        try {
          console.log("Generating thought for action:", action?.type);
          const thought = await generateHomeownerThought(
            gameState.currentTurn.homeowner,
            action,
            gameState.bylaws
          );
          console.log("Generated thought:", thought);
          
          // Update homeowner with their thought
          setGameState(prevState => {
            const updatedHomeowners = [...prevState.homeowners];
            const index = updatedHomeowners.findIndex(h => h.id === prevState.currentTurn.homeowner.id);
            
            if (index !== -1) {
              updatedHomeowners[index] = {
                ...updatedHomeowners[index],
                currentThought: thought
              };
            }
            
            return {
              ...prevState,
              homeowners: updatedHomeowners,
              currentTurn: {
                ...prevState.currentTurn,
                action: action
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
  }, [gameState.currentPhase, gameState.currentTurn.homeowner?.id]);

  // Apply house customization changes when advancing turn
  const advanceToNextTurn = useCallback(() => {
    setGameState(prevState => {
      // Only advance turn during CUSTOMIZATION phase
      if (prevState.currentPhase !== 'CUSTOMIZATION') {
        return prevState;
      }

      const { homeowners, currentTurn, bylaws } = prevState;
      const { homeowner, action } = currentTurn;
      
      if (!homeowner) {
        return prevState; // Safety check
      }
      
      // Apply the action to update the house (if not a SKIP action)
      const updatedHomeowners = [...homeowners];
      const homeownerIndex = updatedHomeowners.findIndex(h => h.id === homeowner.id);
      
      if (homeownerIndex !== -1 && action && action.type !== 'SKIP') {
        // Update the house based on the action
        const updatedHouse = applyHouseAction(homeowner.house, action);
        
        // Update the homeowner's goals progress
        const updatedHomeowner = updateGoalProgress(
          { ...homeowner, house: updatedHouse },
          action,
          updatedHomeowners
        );
        
        // Clear the current thought
        updatedHomeowner.currentThought = null;
        
        // Replace the homeowner in the array
        updatedHomeowners[homeownerIndex] = updatedHomeowner;
      } else if (homeownerIndex !== -1) {
        // Just clear the thought if no action was taken
        updatedHomeowners[homeownerIndex] = {
          ...updatedHomeowners[homeownerIndex],
          currentThought: null
        };
      }
      
      // Find the index of the current homeowner
      const currentIndex = homeowners.findIndex(h => h.id === currentTurn.homeowner.id);
      
      // Get the next homeowner (or go back to the first if we're at the end)
      const nextIndex = (currentIndex + 1) % homeowners.length;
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
            content: `${homeowner.name} may have violated bylaw §${violatedBylaw?.text || 'unknown'}.`
          });
        }
      } else if (action && action.type === 'SKIP') {
        gossips.push({
          day: prevState.currentDay,
          time: 'Customization',
          content: `${homeowner.name} decided not to make any changes today.`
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
          homeowner: nextHomeowner,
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
          return {
            ...prevState,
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
          const updatedHomeowners = [...homeowners];
          
          completedHomeowners.forEach(h => {
            updatedHallOfFame.push({
              id: h.id,
              name: h.name,
              portrait: h.portrait,
              completedDay: currentDay
            });
            
            // In a real implementation, would generate a new homeowner to replace them
            // For now, just reset their goals
            const index = updatedHomeowners.findIndex(homeowner => homeowner.id === h.id);
            if (index !== -1) {
              updatedHomeowners[index] = {
                ...updatedHomeowners[index],
                persistentGoals: updatedHomeowners[index].persistentGoals.map(g => ({
                  ...g,
                  completed: false,
                  progress: 0
                })),
                flexibleGoals: updatedHomeowners[index].flexibleGoals.map(g => ({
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
              homeowner: updatedHomeowners[0],
              number: 1,
              action: null,
            },
            homeowners: updatedHomeowners,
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
            content: `You supported ${supportedHomeowner.name}'s argument with ${influenceAmount} influence.`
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