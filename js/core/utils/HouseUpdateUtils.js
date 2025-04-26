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

  // Determine the actual property name on the house object
  let targetProperty = '';
  switch (target) {
      case 'roof':
          targetProperty = property === 'style' ? 'roofStyle' : 'roofColor';
          break;
      case 'wall':
          targetProperty = property === 'style' ? 'wallStyle' : 'wallColor';
          break;
      case 'door':
          targetProperty = property === 'position' ? 'doorPosition' : 'doorColor';
          break;
      case 'window':
          if (property === 'count') targetProperty = 'windowCount';
          else if (property === 'trimColor') targetProperty = 'windowTrimColor';
          else targetProperty = 'windowColor'; // Default to glass color
          break;
      case 'fence':
          targetProperty = property === 'style' ? 'fenceStyle' : 'fenceColor';
          break;
      case 'gutter':
          targetProperty = 'gutterColor'; // Only color for now
          break;
      // Add cases for natureStrip, frontYard if they get modifiable properties later
      default:
          // Fallback attempt (might not work for all cases)
          targetProperty = target + property.charAt(0).toUpperCase() + property.slice(1);
          console.warn(`Applying modification to potentially unknown property: ${targetProperty}`);
  }

  if (targetProperty && house.hasOwnProperty(targetProperty)) {
      house[targetProperty] = newValue;
  } else if (targetProperty) {
       console.error(`Attempted to modify non-existent property '${targetProperty}' on house object for target '${target}'.`);
  } else {
       console.error(`Could not determine target property for modification action:`, action);
  }
};

/**
 * Applies an item change (add or remove) to a house
 * @param {Object} house - The house to modify
 * @param {Object} action - The item change action
 */
const applyItemChange = (house, action) => {
  const { target, property, newValue } = action;

  // Determine the actual property name on the house object
  let targetProperty = '';
   if (property === 'items') {
      switch (target) {
          case 'frontYard':
              targetProperty = 'frontYardItems';
              break;
          case 'natureStrip':
              targetProperty = 'natureStripItems';
              break;
          case 'roadside':
              targetProperty = 'roadsideItems';
              break;
          default:
              console.warn(`Applying item change to potentially unknown target: ${target}`);
              // Attempt a generic name construction
              targetProperty = target + property.charAt(0).toUpperCase() + property.slice(1);
      }
  } else {
       console.error(`Item change action only supports 'items' property, got: '${property}'`);
       return; // Don't proceed if property isn't 'items'
  }

  if (targetProperty && house.hasOwnProperty(targetProperty)) {
    // Ensure newValue is an array, as expected for item lists
    house[targetProperty] = Array.isArray(newValue) ? newValue : [];
  } else if (targetProperty) {
       console.error(`Attempted to change items on non-existent property '${targetProperty}' on house object for target '${target}'.`);
  } else {
       console.error(`Could not determine target property for item change action:`, action);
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
  // Skip if no action was performed or it wasn't tied to a goal
  if (!action || action.type === 'SKIP' || !action.goalId) {
    return homeowner;
  }

  // Create a deep copy to avoid modifying the original outside this function scope
  // (Although PhaseManager already works with copies, this ensures encapsulation)
  const updatedHomeowner = JSON.parse(JSON.stringify(homeowner));

  // Find the goal that this action was targeting
  const targetGoal = findGoalById(updatedHomeowner, action.goalId);
  if (!targetGoal) {
     console.warn(`Action performed for non-existent goal ID: ${action.goalId}`);
    return updatedHomeowner; // Return the copied state without changes if goal not found
  }

  // Check if goal is already completed
  if (targetGoal.completed) {
      return updatedHomeowner; // No change needed if already done
  }

  // --- Goal Progress Logic (Needs more sophistication) ---
  // TODO: Implement actual checks based on action and goal description
  // For now, simply increment progress for *any* action linked to a goal.
  // This is a placeholder and should be replaced with logic that verifies
  // if the action *actually* moves closer to the goal's conditions.
  // Example: If goal is "blue roof", check if action.newValue is blue.
  const progressIncrement = 25; // Placeholder increment

  targetGoal.progress = Math.min(100, targetGoal.progress + progressIncrement);

  // If progress reaches 100, mark as completed
  if (targetGoal.progress >= 100) {
    targetGoal.completed = true;
    // Optionally add gossip about goal completion here or in PhaseManager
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