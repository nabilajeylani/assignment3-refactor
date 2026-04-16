import { getHabits, saveHabits } from './data.js';
/**
 * Updates weekly progress counts
 */
export function updateWeeklyProgress() {
    const completed = document.getElementById('completed-count');
    const streak = document.getElementById('streak-count');
    const habits = getHabits();

    let completedCount = 0;

    habits.forEach((habit) => {
        if (Array.isArray(habit.scheduledDays)) {
            completedCount += habit.scheduledDays.length;
        }
    });

    const rows = document.querySelectorAll('.habit-row');
    let streakCount = 0;

    if (rows.length > 0) {
        for (let day = 0; day < 7; day++) {
            let allDoneForDay = true;

            rows.forEach((row) => {
                const boxes = row.querySelectorAll('.habit-box');
                if (!boxes[day] || !boxes[day].classList.contains('selected')) {
                    allDoneForDay = false;
                }
            });

            if (allDoneForDay) {
                streakCount++;
            } else {
                break;
            }
        }
    }

    completed.textContent = completedCount;
    streak.textContent = streakCount;
}
/**
 * Renders habit grid to the page
 */
export function renderHabitGrid() {
    const grid = document.getElementById('days-grid');
    if (!grid) return;

    const oldRows = grid.querySelectorAll('.habit-row');
    oldRows.forEach((row) => row.remove());

    const habits = getHabits();

    habits.forEach((habit) => {
        const row = document.createElement('div');
        row.className = 'habit-row';

        const habitDiv = document.createElement('div');
        habitDiv.className = 'habit-name';
        habitDiv.textContent = habit.name;
        row.appendChild(habitDiv);

        for (let i = 0; i < 7; i++) {
            const box = document.createElement('div');
            box.className = 'habit-box';

            if (Array.isArray(habit.scheduledDays) && habit.scheduledDays.includes(i)) {
                box.classList.add('selected');
            }

            box.addEventListener('click', () => {
                box.classList.toggle('selected');

                if (!Array.isArray(habit.scheduledDays)) {
                    habit.scheduledDays = [];
                }

                if (box.classList.contains('selected')) {
                    if (!habit.scheduledDays.includes(i)) {
                        habit.scheduledDays.push(i);
                    }
                } else {
                    habit.scheduledDays = habit.scheduledDays.filter((day) => day !== i);
                }

                habit.scheduledDays.sort((a, b) => a - b);
                saveHabits(habits);
                updateWeeklyProgress();
            });

            row.appendChild(box);
        }

        grid.appendChild(row);
    });

    updateWeeklyProgress();
}