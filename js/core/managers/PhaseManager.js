/**
 * Manages phase transitions and turn advancement logic.
 */
import { applyHouseAction, updateGoalProgress } from '../utils/HouseUpdateUtils.js';
import { addGossip } from './GossipManager.js';

/**
 * Handles the logic for advancing to the next turn within the CUSTOMIZATION phase.
 * Applies the current homeowner's action, updates their goals, and determines
 * if the phase should advance or the next homeowner's turn should begin.
 * @param {Object} prevState - The previous game state.
 * @returns {Object} The new game state.
 */
export const handleNextTurn = (prevState) => {
    // Only advance turn during CUSTOMIZATION phase
    if (prevState.currentPhase !== 'CUSTOMIZATION') {
        return prevState;
    }

    const { homeowners, currentTurn, bylaws, currentDay } = prevState;
    const { homeowner: currentHomeownerObject, action } = currentTurn; // Rename to avoid confusion

    if (!currentHomeownerObject) {
        console.warn("handleNextTurn called with no current homeowner.");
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
            gossips = addGossip(gossips, {
                day: currentDay,
                time: 'Customization',
                content: action.description
            });

            // Add gossip about bylaw violation if applicable
            if (action.violatesBylaw) {
                const violatedBylaw = bylaws.find(b => b.id === action.violatesBylaw);
                gossips = addGossip(gossips, {
                    day: currentDay,
                    time: 'Violation',
                    content: `${currentHomeownerObject.name} may have violated bylaw §${violatedBylaw?.id || 'unknown'}: "${violatedBylaw?.text || 'details missing'}".`
                });
            }

        } else if (action && action.type === 'SKIP') {
            // Add gossip about skipping turn
            gossips = addGossip(gossips, {
                day: currentDay,
                time: 'Customization',
                content: `${currentHomeownerObject.name} decided not to make any changes today.`
            });
        }

        // *** Explicitly clear the thought for the homeowner whose turn just ended ***
        homeownerToUpdate = { ...homeownerToUpdate, currentThought: null };

        // Replace the homeowner in the array
        updatedHomeowners[currentIndex] = homeownerToUpdate;
    } else {
        console.warn("Current homeowner not found in array during handleNextTurn:", currentHomeownerObject.id);
    }

    // --- Determine if it's the last turn or move to next ---
    const isLastHomeownerTurn = currentIndex === updatedHomeowners.length - 1;

    if (isLastHomeownerTurn) {
        // --- Transition to DEBATE phase ---
        console.log("Last homeowner finished. Advancing to DEBATE phase.");
        gossips = addGossip(gossips, {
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
        gossips = addGossip(gossips, {
            day: currentDay,
            time: 'Afternoon', // Should time change? Maybe keep as Customization time?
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
                // *** The thought for the next homeowner will be generated by the useEffect in GameStateProvider ***
            },
            gossips // Include updated gossips
        };
    }
};

/**
 * Handles the logic for advancing between major game phases (DEBATE -> VOTING -> CUSTOMIZATION).
 * @param {Object} prevState - The previous game state.
 * @returns {Object} The new game state.
 */
export const handleAdvancePhase = (prevState) => {
    const { currentPhase, currentDay, homeowners, hallOfFame } = prevState;
    let gossips = [...prevState.gossips];

    switch (currentPhase) {
        case 'DEBATE':
            console.log("Advancing from DEBATE to VOTING");
            gossips = addGossip(gossips, {
                day: currentDay,
                time: 'Evening',
                content: `The debate has concluded. Voting on bylaw enforcement begins.`
            });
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
                gossips
            };

        case 'VOTING':
            console.log("Advancing from VOTING to next day's CUSTOMIZATION");
            // --- End of Day Logic ---
            // Check for completed goals and update Hall of Fame
            const completedHomeowners = homeowners.filter(h =>
                h.persistentGoals.every(g => g.completed) &&
                h.flexibleGoals.every(g => g.completed)
            );
            const updatedHallOfFame = [...hallOfFame];
            let updatedHomeownersVoting = [...homeowners];

            completedHomeowners.forEach(h => {
                if (!updatedHallOfFame.some(fame => fame.id === h.id)) {
                    updatedHallOfFame.push({
                        id: h.id,
                        name: h.name,
                        portrait: h.portrait,
                        completedDay: currentDay
                    });
                    gossips = addGossip(gossips, {
                       day: currentDay,
                       time: 'Evening',
                       content: `${h.name} has completed all their goals and been added to the HOA Hall of Fame!`
                    });
                }
                // Reset goals for the completed homeowner
                const index = updatedHomeownersVoting.findIndex(homeowner => homeowner.id === h.id);
                if (index !== -1) {
                    updatedHomeownersVoting[index] = {
                        ...updatedHomeownersVoting[index],
                        persistentGoals: updatedHomeownersVoting[index].persistentGoals.map(g => ({ ...g, completed: false, progress: 0 })),
                        flexibleGoals: updatedHomeownersVoting[index].flexibleGoals.map(g => ({ ...g, completed: false, progress: 0 }))
                    };
                }
            });

            const nextDay = currentDay + 1;
            const firstHomeownerNextDay = updatedHomeownersVoting[0];

            gossips = addGossip(gossips, {
                day: nextDay,
                time: 'Morning',
                content: `Day ${nextDay} begins. The sun rises over the neighborhood.`
            });
            gossips = addGossip(gossips, {
                day: nextDay,
                time: 'Morning',
                content: `${firstHomeownerNextDay.name}'s turn to customize their property.`
            });

            return {
                ...prevState,
                currentDay: nextDay,
                currentPhase: 'CUSTOMIZATION',
                playerInfluence: prevState.playerInfluence + 5, // Gain influence overnight
                currentTurn: {
                    homeowner: firstHomeownerNextDay,
                    number: 1,
                    action: null,
                },
                homeowners: updatedHomeownersVoting,
                hallOfFame: updatedHallOfFame,
                currentVoting: { // Reset voting state
                    ...prevState.currentVoting,
                    votes: [],
                    options: [],
                    topic: ''
                },
                gossips
            };

        default:
            console.warn(`AdvancePhase called during unexpected phase: ${currentPhase}`);
            return prevState;
    }
};