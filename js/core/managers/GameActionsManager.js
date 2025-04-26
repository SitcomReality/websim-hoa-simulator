/**
 * Manages player-initiated actions like supporting arguments, influencing votes, and suggestions.
 */
import { addGossip } from './GossipManager.js';

export const handleSupportArgument = (prevState, homeownerId, influenceAmount) => {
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
    supportedBy: [ // Add support info
      ...(messages[messageIndex].supportedBy || []),
      { influenceAmount } // Store amount used for potential display later
    ]
  };

  const supportedHomeowner = prevState.homeowners.find(h => h.id === homeownerId);
  const newGossip = {
    day: prevState.currentDay,
    time: 'Debate',
    content: `You supported ${supportedHomeowner?.name || 'Unknown'}'s argument with ${influenceAmount} influence.`
  };

  return {
    ...prevState,
    playerInfluence: prevState.playerInfluence - influenceAmount,
    playerCredibility: prevState.playerCredibility + 1, // Small credibility boost
    currentDebate: {
      ...prevState.currentDebate,
      messages
    },
    gossips: addGossip(prevState.gossips, newGossip)
  };
};

export const handleInfluenceVote = (prevState, homeownerId, optionId, influenceAmount) => {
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

  const newGossip = {
    day: prevState.currentDay,
    time: 'Voting',
    content: `You influenced ${homeowner.name} to vote for "${option.text}" with ${influenceAmount} influence.`
  };

  return {
    ...prevState,
    playerInfluence: prevState.playerInfluence - influenceAmount,
    playerCredibility: prevState.playerCredibility + 2, // Bigger credibility boost
    currentVoting: {
      ...prevState.currentVoting,
      votes
    },
    gossips: addGossip(prevState.gossips, newGossip)
  };
};

export const handleSubmitSuggestion = (prevState, { content, influenceAmount, isAnonymous }) => {
  if (prevState.playerInfluence < influenceAmount) {
    // Add gossip about lack of influence?
    return prevState;
  }

  const newGossip = {
    day: prevState.currentDay,
    time: 'Suggestion Box',
    content: `${isAnonymous ? 'An anonymous resident' : 'You'} suggested: "${content}" (Cost: ${influenceAmount} influence)`
  };

  return {
    ...prevState,
    playerInfluence: prevState.playerInfluence - influenceAmount,
    playerCredibility: prevState.playerCredibility + (isAnonymous ? 0 : 2), // Credibility boost only if not anonymous
    gossips: addGossip(prevState.gossips, newGossip)
  };
};