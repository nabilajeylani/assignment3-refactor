/**
 * Gets all habits from localStorage
 * @returns {Array} list of habits
 */
export function getHabits() {
    return JSON.parse(localStorage.getItem('habit')) || [];
}
/**
 * Saves habits to localStorage
 * @param {Array} habits list of habits
 */
export function saveHabits(habits) {
    localStorage.setItem('habit', JSON.stringify(habits));
}
/**
 * Gets saved username
 * @returns {string|null}
 */
export function getUsername() {
    return localStorage.getItem('username');
}
/**
 * Saves username
 * @param {string} name
 */
export function saveUsername(name) {
    localStorage.setItem('username', name);
}
/**
 * Gets saved theme
 * @returns {string|null}
 */
export function getTheme() {
    return localStorage.getItem('theme');
}
/**
 * Saves selected theme
 * @param {string} theme
 */
export function saveTheme(theme) {
    localStorage.setItem('theme', theme);
}
/**
 * Validates imported habit data
 * @param {Array} data
 * @throws {Error} if invalid
 */
export function validateHabits(data) {
    if (!Array.isArray(data)) {
        throw new Error('Invalid format');
    }

    if (data.length === 0) {
        throw new Error('JSON file is empty');
    }

    data.forEach((habit, index) => {
        if (!Object.prototype.hasOwnProperty.call(habit, 'name')) {
            throw new Error(`Habit at index ${index} is missing name`);
        }

        if (!Object.prototype.hasOwnProperty.call(habit, 'completed')) {
            throw new Error(`Habit at index ${index} is missing completed`);
        }
    });

    return true;
}
/**
 * Imports habits from a JSON file
 * @param {File} file
 * @param {Function} onSuccess callback after import
 */
export function importHabits(file, onSuccess) {
    if (!file) return;

    const reader = new FileReader();

    reader.addEventListener('load', (e) => {
        try {
            const importedHabits = JSON.parse(e.target.result);
            validateHabits(importedHabits);

            const existingHabits = getHabits();
            existingHabits.push(...importedHabits);
            saveHabits(existingHabits);

            if (onSuccess) {
                onSuccess();
            }
        } catch (error) {
            console.error('Error parsing JSON:', error);
            alert('Invalid habit file');
        }
    });

    reader.readAsText(file);
}