export const simulateDebate = async (homeowners, topic, bylaws) => {
  // In a real implementation, this would use LLM to generate debate content
  
  // For now, we'll return a simulated debate with placeholder messages
  const messages = [];
  
  homeowners.forEach(homeowner => {
    messages.push({
      homeownerId: homeowner.id,
      content: `I believe that we should focus on keeping the neighborhood looking uniform and well-maintained.`,
      timestamp: new Date().toISOString(),
      supportedBy: []
    });
  });
  
  homeowners.forEach(homeowner => {
    messages.push({
      homeownerId: homeowner.id,
      content: `That last proposal clearly violates section 3 of our bylaws!`,
      timestamp: new Date().toISOString(),
      supportedBy: []
    });
  });
  
  homeowners.forEach(homeowner => {
    messages.push({
      homeownerId: homeowner.id,
      content: `I think we need to focus on what's best for property values rather than personal preferences.`,
      timestamp: new Date().toISOString(),
      supportedBy: []
    });
  });
  
  return messages;
};

/**
 * Advances the debate to the next speaker
 * @param {Object} prevState - Current game state
 * @returns {Object} Updated game state with the next speaker
 */
export const advanceToNextSpeaker = (prevState) => {
  if (prevState.currentPhase !== 'DEBATE') {
    console.warn("Cannot advance speaker outside of DEBATE phase");
    return prevState;
  }

  const { homeowners, currentDebate } = prevState;
  const currentSpeakerId = currentDebate.currentSpeaker;
  
  // Find the current speaker's index
  const currentIndex = homeowners.findIndex(h => h.id === currentSpeakerId);
  
  // Determine next speaker
  let nextIndex;
  if (currentIndex === -1 || currentIndex >= homeowners.length - 1) {
    nextIndex = 0; // Loop back to first homeowner
  } else {
    nextIndex = currentIndex + 1;
  }
  
  const nextSpeakerId = homeowners[nextIndex].id;
  
  // Generate a new message from the next speaker
  const debateMessages = [...currentDebate.messages];
  debateMessages.push({
    homeownerId: nextSpeakerId,
    content: generateDebateMessage(homeowners[nextIndex], prevState.bylaws, debateMessages),
    timestamp: new Date().toISOString(),
    supportedBy: []
  });
  
  return {
    ...prevState,
    currentDebate: {
      ...currentDebate,
      currentSpeaker: nextSpeakerId,
      messages: debateMessages
    }
  };
};

/**
 * Generates a debate message for a homeowner
 * @param {Object} homeowner - The homeowner speaking
 * @param {Array} bylaws - Current bylaws
 * @param {Array} previousMessages - Previous debate messages
 * @returns {String} A debate message
 */
const generateDebateMessage = (homeowner, bylaws, previousMessages) => {
  // This would ideally use LLM to generate contextually relevant messages
  // For now, use simple templates based on homeowner's goals
  
  const messageTemplates = [
    `I strongly believe that ${homeowner.persistentGoals[0]?.description.toLowerCase() || 'we should maintain high standards'}.`,
    `Has anyone considered how these changes affect our property values?`,
    `What about the bylaw that says "${bylaws[0]?.text || 'properties must be maintained'}"?`,
    `I'm concerned about some of the recent modifications to homes in our neighborhood.`,
    `We need to enforce the rules more strictly or everyone will start making whatever changes they want!`,
    `I think we should be more flexible with homeowners who are trying to express themselves.`,
    `My top priority is ensuring that ${homeowner.flexibleGoals[0]?.description.toLowerCase() || 'our neighborhood looks cohesive'}.`,
    `I disagree with the previous point. We should focus on individual property rights.`
  ];
  
  // Pick a random message but try to make it somewhat related to the homeowner's goals
  let messageIndex = Math.floor(Math.random() * messageTemplates.length);
  
  // If this is not the first message, make it sometimes respond to previous messages
  if (previousMessages.length > 0 && Math.random() > 0.5) {
    return `I must respond to the previous comment. ${messageTemplates[messageIndex]}`;
  }
  
  return messageTemplates[messageIndex];
};