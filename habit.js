// habit.js

// Function to add a custom habit
export function addHabit(habitName, habitCategory, habitDescription) {
    const habit = {
        name: habitName,
        category: habitCategory,
        description: habitDescription,
        done: false,
        streak: 0
    };
    console.log("Habit added:", habit);
    return habit;
}

// Function to remove a habit
export function removeHabit(habitName) {
    console.log("Habit removed:", habitName);
}