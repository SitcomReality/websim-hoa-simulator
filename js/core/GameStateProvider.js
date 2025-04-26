// No React import needed - use global React
// Destructure necessary hooks from global React
const { createContext, useContext, useState, useCallback } = React;
import { generateHomeowners } from './generators/HomeownerGenerator.js';
import { generateBylaws } from './generators/BylawGenerator.js';
import { simulateDebate } from './managers/DebateManager.js';
import { processVoting } from './managers/VotingManager.js';
import { simulateHouseCustomization } from './managers/HouseCustomizationManager.js';
import { addGossip } from './managers/GossipManager.js';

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
      },
    }));

    return true;
  };

  // New function to advance to the next homeowner's turn
  const advanceToNextTurn = useCallback(() => {
    setGameState(prevState => {
      // Only advance turn during CUSTOMIZATION phase
      if (prevState.currentPhase !== 'CUSTOMIZATION') {
        return prevState;
      }

      const { homeowners, currentTurn } = prevState;
      
      // Find the index of the current homeowner
      const currentIndex = homeowners.findIndex(h => h.id === currentTurn.homeowner.id);
      
      // Get the next homeowner (or go back to the first if we're at the end)
      const nextIndex = (currentIndex + 1) % homeowners.length;
      const nextHomeowner = homeowners[nextIndex];
      
      // Determine if this completes a full rotation of turns
      const isLastHomeowner = nextIndex === 0;
      const nextTurnNumber = isLastHomeowner ? 1 : currentTurn.number + 1;
      
      // Add gossip about the turn change
      const gossips = [...prevState.gossips];
      gossips.push({
        day: prevState.currentDay,
        time: 'Afternoon',
        content: `${nextHomeowner.name}'s turn to customize their property.`
      });

      return {
        ...prevState,
        currentTurn: {
          homeowner: nextHomeowner,
          number: nextTurnNumber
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
          const nextDay = currentDay + 1;
          return {
            ...prevState,
            currentDay: nextDay,
            currentPhase: 'CUSTOMIZATION',
            playerInfluence: prevState.playerInfluence + 5,
            currentTurn: {
              homeowner: homeowners[0],
              number: 1,
            },
            gossips: [
              ...prevState.gossips,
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