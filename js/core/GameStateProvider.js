import React, { createContext, useContext, useState, useCallback } from 'react';
import { generateHomeowners } from './generators/HomeownerGenerator.js';
import { generateBylaws } from './generators/BylawGenerator.js';
import { simulateDebate } from './managers/DebateManager.js';
import { processVoting } from './managers/VotingManager.js';
import { simulateHouseCustomization } from './managers/HouseCustomizationManager.js';
import { addGossip } from './managers/GossipManager.js';

const GameStateContext = createContext();

export const useGameState = () => useContext(GameStateContext);

const GameStateProvider = ({ children }) => {
  const [gameState, setGameState] = useState({
    isInitialized: false,
    currentDay: 1,
    currentPhase: 'SETUP', // SETUP, CUSTOMIZATION, DEBATE, VOTING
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

  // Initialize new game
  const initializeGame = async () => {
    // This is just a placeholder. In a real implementation, you would load any saved state
    setGameState(prevState => ({
      ...prevState,
      isInitialized: false,
    }));
    return true;
  };

  // Start a new game with the given number of homes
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

  // Advance to the next game phase
  const advancePhase = useCallback(async () => {
    setGameState(prevState => {
      const { currentPhase, currentDay, homeowners } = prevState;
      
      // Determine the next phase based on the current phase
      switch (currentPhase) {
        case 'CUSTOMIZATION':
          // Move to DEBATE phase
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
          // Move to VOTING phase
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
          // Move to next day, back to CUSTOMIZATION phase
          const nextDay = currentDay + 1;
          return {
            ...prevState,
            currentDay: nextDay,
            currentPhase: 'CUSTOMIZATION',
            playerInfluence: prevState.playerInfluence + 5, // Replenish influence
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
  }, []);

  // Support an argument in a debate
  const supportArgument = useCallback((homeownerId, influenceAmount) => {
    setGameState(prevState => {
      // Ensure the player has enough influence
      if (prevState.playerInfluence < influenceAmount) {
        return prevState;
      }

      // Find the latest message from the specified homeowner
      const messages = [...prevState.currentDebate.messages];
      const messageIndex = messages.findIndex(m => m.homeownerId === homeownerId);
      
      if (messageIndex === -1) {
        return prevState;
      }
      
      // Mark the message as supported
      messages[messageIndex] = {
        ...messages[messageIndex],
        supportedBy: [
          ...(messages[messageIndex].supportedBy || []),
          { influenceAmount }
        ]
      };
      
      // Add a gossip about the player supporting an argument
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
            time: 'During debate',
            content: `You supported ${supportedHomeowner.name}'s argument with ${influenceAmount} influence.`
          }
        ]
      };
    });
  }, []);

  // Influence a vote
  const influenceVote = useCallback((homeownerId, optionId, influenceAmount) => {
    setGameState(prevState => {
      // Ensure the player has enough influence
      if (prevState.playerInfluence < influenceAmount) {
        return prevState;
      }
      
      // Find the homeowner and option
      const homeowner = prevState.homeowners.find(h => h.id === homeownerId);
      const option = prevState.currentVoting.options.find(o => o.id === optionId);
      
      if (!homeowner || !option) {
        return prevState;
      }
      
      // Add the influenced vote
      const votes = [...prevState.currentVoting.votes];
      
      // Remove any existing vote by this homeowner
      const existingVoteIndex = votes.findIndex(v => v.homeownerId === homeownerId);
      if (existingVoteIndex !== -1) {
        votes.splice(existingVoteIndex, 1);
      }
      
      // Add the new vote
      votes.push({
        homeownerId,
        optionId,
        influencedBy: true
      });
      
      // Add a gossip about the player influencing a vote
      return {
        ...prevState,
        playerInfluence: prevState.playerInfluence - influenceAmount,
        playerCredibility: prevState.playerCredibility + 2, // Larger credibility boost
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
  }, []);

  // Submit a suggestion to the suggestion box
  const submitSuggestion = useCallback(({ content, influenceAmount, isAnonymous }) => {
    setGameState(prevState => {
      // Ensure the player has enough influence
      if (prevState.playerInfluence < influenceAmount) {
        return prevState;
      }
      
      // Add a gossip about the suggestion
      return {
        ...prevState,
        playerInfluence: prevState.playerInfluence - influenceAmount,
        playerCredibility: prevState.playerCredibility + (isAnonymous ? 0 : 2), // Credibility boost only if not anonymous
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
  }, []);

  const value = {
    gameState,
    initializeGame,
    startGame,
    advancePhase,
    supportArgument,
    influenceVote,
    submitSuggestion
  };

  // Avoid JSX: return React.createElement
  return React.createElement(
    GameStateContext.Provider,
    { value },
    children
  );
};

export default GameStateProvider;