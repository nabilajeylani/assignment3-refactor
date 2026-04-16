# Habit Tracker Refactor

## Task 1a Current Architecture

In Assignment 2, the habit tracker used multiple JavaScript files like tableTracking.js and habit.js. These files were doing a mix of things at the same time.

A good example would be habit.js was used to add and remove habits but also changed what showed on the screen. tableTracking.js handled the tracking grid and updating progress.

The code was kind of mixed together. The same files were handling both the data and the UI, which made it harder to understand and fix if something broke.

### Before Diagram

main.html  
  habit.js  
  tableTracking.js  
  style.css  


  ## Task 1b Proposed Modular Design

For the refactor, I split the project into three main JavaScript files with clearer jobs.

app.js  
This file handles the main event listeners and connects the other files together.

Exposes  
page setup  
button events  
theme change event  
import event  

data.js  
This file handles saving and loading data from localStorage and checking imported data.

Exposes  
getHabits()  
saveHabits()  
getUsername()  
saveUsername()  
getTheme()  
saveTheme()  
validateHabits()  
importHabits()  

utils.js  
This file handles updating the habit grid and weekly progress on the page.

Exposes  
renderHabitGrid()  
updateWeeklyProgress()  

This refactor improved the project because each file now has a clearer purpose. It also follows single responsibility better since the code for events, data, and rendering is separated.

### Refactor Items

Moved localStorage and import logic into data.js so data handling is in one place.

Moved grid rendering and progress updates into utils.js so UI updates are separated from storage logic.

Kept app.js focused on connecting the page events to the other modules.

### After Diagram

index.html  
  app.js  
  data.js  
  utils.js  
  style.css  

  ## Task 2 Refactors Implemented

### Refactor 1

I moved the data related logic into data.js. This includes saving habits, loading habits, storing the username, storing the theme, and importing JSON habit data.

This made the code cleaner because app.js no longer has to handle localStorage directly.

### Refactor 2

I moved the rendering logic into utils.js. This includes building the habit grid and updating the weekly progress section.

This made the project easier to read because the UI update code is now separated from the event handling code in app.js.

### Result

After the refactor, the habit tracker still works the same as Assignment 2, but the code is more organized and easier to follow.
## How to Run

Open index.html in the browser.