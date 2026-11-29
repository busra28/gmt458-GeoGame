# ROTA – Türkiye'yi Keşfet

🌐 **Live Website:** https://busra28.github.io/gmt458-GeoGame/

🎮 **Interactive Geography Game**

**Course:** GMT 458 – Web GIS  
**Assignment:** Assignment 2 – GeoGame  
**Project Name:** ROTA  
**Technologies:** HTML5, CSS3, JavaScript, Leaflet.js

---

## 1. Project Overview

ROTA is an interactive, browser-based geography game designed to help users discover Türkiye through an engaging combination of geographic exploration, cultural knowledge, and location-based challenges.

The main objective is to identify the correct geographical location of a given destination on an interactive map of Türkiye. Players receive questions, clues, and visual information related to different subjects, including music, art, history, sports, and general trivia. They must interpret the information and select the correct location on the map before time runs out.

Unlike a traditional quiz, ROTA makes geographical knowledge an essential part of the gameplay. Players must use spatial awareness, map navigation, and geographical reasoning to find the correct destinations.

The game includes three difficulty levels, a scoring system, a countdown timer, limited attempts, and a progression system that allows players to complete different challenges.

## 2. Main Objectives

The main objectives of ROTA are:

- To develop an interactive geography-based browser game using HTML, CSS, and JavaScript.
- To improve users' geographical knowledge of Türkiye.
- To combine cultural, historical, musical, and sports-related information with geographic locations.
- To provide an engaging experience through interactive maps and time-based challenges.
- To demonstrate the practical use of web mapping technologies and JavaScript event handling.

## 3. Game Features

### 3.1. Interactive Map

ROTA uses Leaflet.js to display an interactive map of Türkiye.

Players select their answers by clicking on the map. The selected coordinates are compared with the actual coordinates of the target location.

The map supports:
- Interactive map navigation.
- Zoom-in and zoom-out controls.
- Click-based location selection.
- Distance calculation between the selected point and the correct destination.
- Visual feedback based on the accuracy of the selected location.

### 3.2. Difficulty Levels

The game includes three difficulty levels:

| Difficulty | Questions | Time Limit | Score Multiplier |
|---|---:|---:|---:|
| Easy | 6 | 240 seconds | ×1.0 |
| Medium | 6 | 180 seconds | ×1.25 |
| Hard | 6 | 150 seconds | ×1.5 |

Each difficulty level contains a different set of six questions. The difficulty level affects the available time and the score multiplier.

A total of **18 challenges** are included in the game.

### 3.3. Categories

The game combines different subjects to make geographical exploration more interesting:

- **Music:** Questions about musicians, concert venues, and music-related locations.
- **Art & History:** Questions about historical sites, monuments, museums, and cultural heritage.
- **Sports:** Questions about stadiums, sporting venues, and sports-related locations.
- **Trivia:** General knowledge questions connected to geographical places and regions.

These themes help users discover different aspects of Türkiye while playing.

### 3.4. Time-Based Gameplay

Each difficulty level has a countdown timer.

Players must complete the challenges within the allocated time. The available time decreases as the difficulty increases.

The timer adds a competitive element to the game and encourages players to make accurate decisions efficiently.

### 3.5. Attempts and Lives

Players have three attempts for each question.

If the selected location is incorrect, the player can try again while the remaining attempts are displayed on the interface.

This mechanic allows players to improve their guesses without making the game entirely dependent on a single click.

### 3.6. Scoring System

The score depends on the distance between the player's selected location and the actual target coordinates.

The Haversine formula is used to calculate the geographical distance between two coordinate pairs on the Earth's surface.

The scoring system rewards more accurate guesses and applies a difficulty multiplier.

The scoring formula is:

`Score = max(100, round((600 - distance × 12) × multiplier))`

Where:

- `distance` represents the calculated distance in kilometres.
- `multiplier` represents the difficulty multiplier.
- The minimum score per evaluated guess is 100 points.

The difficulty multipliers are:

- Easy: 1.0
- Medium: 1.25
- Hard: 1.5

A guess within 25 kilometres of the correct location is accepted as correct.

The total score is accumulated throughout the current game session.

## 4. Game Progression

The game follows a structured progression:

1. **Home Screen:** Players enter the game through the ROTA introduction screen.
2. **Difficulty Selection:** Players choose Easy, Medium, or Hard.
3. **Challenge:** A question and a geographical clue are presented.
4. **Map Interaction:** Players click on the interactive map to identify the target location.
5. **Distance Calculation:** The selected coordinates are compared with the target coordinates using the Haversine formula.
6. **Feedback:** The game provides feedback about the selected location and the remaining attempts.
7. **Progression:** Players continue to the next question after completing the current challenge.
8. **Game Completion:** The game displays the final result after the challenges are completed or the available time expires.

Each difficulty level contains six questions, making the game consist of 18 challenges in total.

## 5. User Interface and Design

ROTA has a custom-designed interface developed using HTML and CSS.

The design aims to create a modern geographic exploration experience rather than a conventional quiz interface.

The main design elements include:

- An animated introductory screen with a geographical map background.
- Floating category icons representing different subjects.
- A central start button and an interactive difficulty selection screen.
- A map-based gameplay interface.
- A question panel containing the destination name, description, and geographical clue.
- Score, timer, attempt, and progress indicators.
- Animated feedback elements and visual transitions.

The interface uses a blue, teal, and green colour palette to reflect the geographic exploration theme.

The layout is designed to keep the map and the question information visible together during gameplay.

## 6. Technologies and Libraries

The project uses the following technologies:

| Technology / Library | Purpose |
|---|---|
| HTML5 | Structure and content of the web application |
| CSS3 | Layout, styling, animations, and responsive interface |
| JavaScript | Game logic, event handling, scoring, and interactions |
| Leaflet.js 1.9.4 | Interactive map implementation |
| Chart.js | JavaScript charting library included in the project |

### Mapping and Geographic Data

Leaflet is used to create the interactive map and handle geographical interactions.

Esri map tiles are used as the basemap to provide geographical context and help players identify locations across Türkiye.

The map interaction relies on geographical coordinates (latitude and longitude).

The Haversine formula is used to calculate distances between the selected coordinates and the correct destination.

## 7. JavaScript Implementation

### 7.1. Event Handlers

Event handlers are essential for making the game interactive. Three important examples implemented in the project are:

**1. Difficulty Selection – Click Event**

When a player clicks on a difficulty button, a click event handler identifies the selected difficulty.

The game then configures the corresponding question set, time limit, and score multiplier before starting the challenge.

**2. Map Interaction – Click Event**

The map click event captures the geographical coordinates selected by the player.

These coordinates are passed to the distance calculation function, which compares the player's guess with the actual destination coordinates.

The result is then used to update the game state and provide feedback.

**3. Continue Button – Click Event**

The continue button handles progression between questions.

When clicked, it moves the game to the next challenge, updates the question counter and progress indicators, and displays the next question.

These event handlers allow the user interface and game logic to respond dynamically to player actions.

### 7.2. Use of Closures

Closures are used in the JavaScript implementation to maintain access to variables and functions within their original lexical scope.

The game logic and helper functions are organized within the `DOMContentLoaded` callback.

This structure allows functions defined inside the callback to access shared game variables and helper functions without exposing all of them globally.

For example, the game functions can access shared information such as the current question, score, remaining attempts, and timer state.

The `$` helper function is also defined within this scope and is used to access DOM elements efficiently.

This approach helps organize the code, maintain shared game state, and reduce unnecessary global variables.

### 7.3. DOM Manipulation

The Document Object Model (DOM) is used to dynamically update the interface during gameplay.

JavaScript interacts with HTML elements using methods such as:

- `document.getElementById()` to access specific elements.
- `textContent` to update question text, scores, and timer values.
- `classList.add()` and `classList.remove()` to change interface states and apply visual effects.
- `style` properties to update certain visual elements dynamically.

These operations allow the game to update the score, remaining attempts, question progress, timer, and feedback messages without reloading the page.

## 8. Geographic Distance Calculation

The Haversine formula is used to calculate the great-circle distance between two geographical points.

The formula considers the latitude and longitude of both points and calculates the shortest surface distance between them.

This is particularly useful for ROTA because the player's answer is based on clicking a geographical location rather than selecting a predefined multiple-choice option.

The calculated distance is used to evaluate the accuracy of the player's guess and determine the corresponding feedback and score.

## 9. Data and Map Sources

The project uses geographical coordinates associated with the selected destinations in Türkiye.

The basemap is provided by Esri through its map tile services.

The map is displayed using Leaflet.js.

These resources provide the geographical foundation for the game's location-based questions and interactions.

## 10. AI Assistance and Learning

## 10. AI Assistance and Learning

AI tools were used occasionally as supplementary learning and troubleshooting resources during the development of this project.

ChatGPT was consulted mainly when encountering programming errors or difficulties during implementation. It provided guidance on understanding HTML, CSS, and JavaScript concepts, identifying possible causes of errors, and suggesting solutions when needed.

The AI tool wasn't used to generate the entire project or replace the development process. The design decisions, project structure, implementation, testing, and modifications were carried out as part of the individual development process.

This experience helped improve problem-solving skills, understand web development concepts, and gain practical experience in developing an interactive geographical game.


## 11. Learning Outcomes

Through the development of ROTA, the following concepts were explored and practiced:

- Creating a browser-based application using HTML, CSS, and JavaScript.
- Integrating Leaflet.js into a web application.
- Working with geographical coordinates and interactive maps.
- Handling mouse click events and user interactions.
- Applying the Haversine formula for geographical distance calculations.
- Using JavaScript closures and managing shared state.
- Manipulating HTML elements through the DOM.
- Implementing time-based game mechanics and scoring systems.
- Designing an interactive and visually engaging user interface.
- Organizing and publishing a web application using GitHub.

## 12. Project Structure

The project is organized into the following main files:

```text
ROTA/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

- `index.html`: Contains the structure and main elements of the game.
- `style.css`: Defines the visual design, layout, animations, and styling.
- `script.js`: Contains the game logic, questions, map interactions, event handlers, timer, and scoring system.
- `README.md`: Provides documentation about the project, its features, and implementation.

## 13. Deployment

ROTA is designed as a browser-based web application.

The project is hosted using GitHub Pages, allowing users to access and play the game directly through a web browser without installing additional software.


---

**ROTA – Discover Türkiye, One Location at a Time.**
