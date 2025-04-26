// Utility functions for updating a house based on homeowner actions

/**
 * Updates a house based on the given action
 * @param {Object} house - The house to update
 * @param {Object} action - The action to apply
 * @returns {Object} The updated house
 */
export const applyHouseAction = (house, action) => {
  if (!action || action.type === 'SKIP') {
    return house;
  }

  // Create a deep copy of the house to avoid modifying the original
  const updatedHouse = JSON.parse(JSON.stringify(house));
  
  // Handle different action types
  if (action.type === 'MODIFY') {
    applyModification(updatedHouse, action);
  } else if (action.type === 'ADD' || action.type === 'REMOVE') {
    applyItemChange(updatedHouse, action);
  }
  
  return updatedHouse;
};

/**
 * Applies a modification to a house property
 * @param {Object} house - The house to modify
 * @param {Object} action - The modification action
 */
const applyModification = (house, action) => {
  const { target, property, newValue } = action;
  
  // Handle special cases for different targets and properties
  if (target === 'roof' && property === 'color') {
    house.roofColor = newValue;
  } else if (target === 'roof' && property === 'style') {
    house.roofStyle = newValue;
  } else if (target === 'wall' && property === 'color') {
    house.wallColor = newValue;
  } else if (target === 'door' && property === 'color') {
    house.doorColor = newValue;
  } else if (target === 'door' && property === 'position') {
    house.doorPosition = newValue;
  } else if (target === 'window' && property === 'color') {
    house.windowColor = newValue;
  } else if (target === 'window' && property === 'trimColor') {
    house.windowTrimColor = newValue;
  } else if (target === 'window' && property === 'count') {
    house.windowCount = newValue;
  } else if (target === 'fence' && property === 'color') {
    house.fenceColor = newValue;
  } else if (target === 'fence' && property === 'style') {
    house.fenceStyle = newValue;
  } else if (target === 'gutter' && property === 'color') {
    house.gutterColor = newValue;
  } else {
    // Default case for any other properties
    const fullProperty = target + property.charAt(0).toUpperCase() + property.slice(1);
    house[fullProperty] = newValue;
  }
};

/**
 * Applies an item change (add or remove) to a house
 * @param {Object} house - The house to modify
 * @param {Object} action - The item change action
 */
const applyItemChange = (house, action) => {
  const { target, property, newValue } = action;
  
  // Handle different item locations
  if (target === 'frontYard' && property === 'items') {
    house.frontYardItems = newValue;
  } else if (target === 'natureStrip' && property === 'items') {
    house.natureStripItems = newValue;
  } else if (target === 'roadside' && property === 'items') {
    house.roadsideItems = newValue;
  } else {
    // Default case for any other item arrays
    const fullProperty = target + property.charAt(0).toUpperCase() + property.slice(1);
    house[fullProperty] = newValue;
  }
};

/**
 * Calculates progress towards goals based on the current house state
 * @param {Object} homeowner - The homeowner whose goals to update
 * @param {Object} action - The action that was performed
 * @param {Array} allHomeowners - All homeowners for neighborhood-wide goals
 * @returns {Object} Updated homeowner with progress calculated
 */
export const updateGoalProgress = (homeowner, action, allHomeowners) => {
  // Skip if no action was performed
  if (!action || action.type === 'SKIP' || !action.goalId) {
    return homeowner;
  }
  
  // Create a deep copy to avoid modifying the original
  const updatedHomeowner = JSON.parse(JSON.stringify(homeowner));
  
  // Find the goal that this action was targeting
  const targetGoal = findGoalById(updatedHomeowner, action.goalId);
  if (!targetGoal) {
    return updatedHomeowner;
  }
  
  // Increment progress for the goal this action targeted
  targetGoal.progress += 25; // Increment by 25% for each action towards this goal
  
  // If progress is 100 or more, mark as completed
  if (targetGoal.progress >= 100) {
    targetGoal.completed = true;
    targetGoal.progress = 100;
  }
  
  return updatedHomeowner;
};

/**
 * Finds a goal by ID in either persistent or flexible goals
 * @param {Object} homeowner - The homeowner object
 * @param {String} goalId - The ID of the goal to find
 * @returns {Object|null} The found goal or null
 */
const findGoalById = (homeowner, goalId) => {
  let goal = homeowner.persistentGoals.find(g => g.id === goalId);
  if (!goal) {
    goal = homeowner.flexibleGoals.find(g => g.id === goalId);
  }
  return goal;
};