import {
    getHabits,
    saveHabits,
    getUsername,
    saveUsername,
    getTheme,
    saveTheme,
    importHabits
} from './data.js';

import { renderHabitGrid } from './utils.js';

const fileInput = document.getElementById('import-file');
const usernameInput = document.getElementById('username');
const usernameContainer = document.getElementById('username-container');
const header = document.getElementById('main-title');
const themeSelect = document.getElementById('theme-select');

const savedUser = getUsername();

if (savedUser) {
    header.textContent = `Welcome, ${savedUser}`;
} else {
    usernameContainer.removeAttribute('hidden');
}

document.getElementById('submit-btn').addEventListener('click', () => {
    const value = usernameInput.value.trim();

    if (value) {
        saveUsername(value);
        header.textContent = `Welcome, ${value}`;
        usernameContainer.setAttribute('hidden', '');
    }
});

fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    importHabits(file, renderHabitGrid);
});

document.getElementById('open-btn').addEventListener('click', () => {
    document.getElementById('modal').removeAttribute('hidden');
});

document.getElementById('close-btn').addEventListener('click', () => {
    document.getElementById('modal').setAttribute('hidden', '');
    document.getElementById('habit-form').reset();
});

document.getElementById('habit-form').addEventListener('submit', (e) => {
    e.preventDefault();

    const newHabit = {
        name: document.getElementById('habit-name').value.trim(),
        description: document.getElementById('habit-description').value.trim(),
        category: document.getElementById('habit-category').value.trim(),
        completed: false,
        scheduledDays: [],
        completionHistory: [],
        streak: 0
    };

    if (!newHabit.name || !newHabit.category) {
        return;
    }

    const existingHabits = getHabits();
    existingHabits.push(newHabit);
    saveHabits(existingHabits);

    document.getElementById('modal').setAttribute('hidden', '');
    document.getElementById('habit-form').reset();

    renderHabitGrid();
});

document.getElementById('remove-btn').addEventListener('click', () => {
    const habitName = prompt('Enter the habit name to remove:');

    if (habitName) {
        const habits = getHabits();
        const lastIndex = habits.findLastIndex((h) => h.name === habitName);

        if (lastIndex > -1) {
            habits.splice(lastIndex, 1);
            saveHabits(habits);
            renderHabitGrid();
        } else {
            alert('Habit not found.');
        }
    }
});

function applyTheme() {
    const selectedTheme = themeSelect.value;
    document.documentElement.setAttribute('data-theme', selectedTheme);
    saveTheme(selectedTheme);
}

themeSelect.addEventListener('change', applyTheme);

const savedTheme = getTheme();
if (savedTheme) {
    themeSelect.value = savedTheme;
    applyTheme();
}

renderHabitGrid();