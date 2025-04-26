import * as ActionGenerators from './actions/index.js';

export const determineHomeownerAction = (homeowner, bylaws, allHomeowners) => {
  // // Skip turn if all goals are completed or no valid goal can be found
  if (ActionGenerators.areAllGoalsCompleted(homeowner)) {
    return ActionGenerators.createSkipAction();
  
  const goal = ActionGenerators.getIncompleteGoal(homeowner?    if (!goal)     turn
    return ActionGenerators.createRandomSkip('No incomplete goals found');

  return ActionGenerators.generateActionForGoal(    home,
    goal,
    bylaws,
 allHomeowners
 );
}

export const { 
  AllGoalsCompleted: areAllGoalsCompleted,
  getIncompleteGoal = selectGoalToWorkTowards,
} from = './actions/utils.js';

