# Lights Out – 5×5 Puzzle Game (React)

This project implements the classic **5×5 Lights Out Puzzle** using **React**, following the requirements of the GAME course assignment.

The game consists of a grid of 25 lights (ON/OFF).  
Clicking a light toggles:

- The clicked light  
- Its UP neighbor  
- Its DOWN neighbor  
- Its LEFT neighbor  
- Its RIGHT neighbor  

(Diagonal lights do NOT toggle.)

The objective is to **turn all lights OFF**.

---

Features Implemented

 5×5 Grid Layout
Built using CSS Grid to display 25 lights in a clean layout.

Light Toggling Logic
Correct neighbor toggling based on index, without diagonal effects.

Win Detection
Checks if all lights are OFF and displays a win message.

Undo Feature
Stores the full **history of board states**, allowing the player to undo moves.

Reset & New Random Game
  Reset → all lights off  
  New Random Game → generates new puzzle state  

Clean React Architecture
Organized into the following components:

- `App.jsx`
- `Game.jsx`
- `Grid.jsx`
- `Light.jsx`

State Management (useState)
Game state handled with React state hooks:
Lights array  
- Move counter  
- Move history  
- Current move index  

Lifting State Up
All game-related state lives in **Game.jsx**, ensuring consistent behavior.

---
React Concepts Used

| Concept | Usage |
|--------|--------|
| Components | Light, Grid, Game, App |
| State (useState) | Lights, history, moves |
| Props | Data passed from Game → Grid → Light |
| Event Handling | onClick for toggling |
| Lifting State Up | Game manages global logic |
| Immutability | State arrays are cloned, not mutated |

---

---

How to Run the Project

1.Install dependencies:
     npm install
2. Start development server:
    npm run dev


Visit:

http://localhost:5173

Questions – Answers
1. Why is “lifting state up” necessary for implementing the “undo” feature?

Undo requires tracking all previous board states, which means the entire history must be stored in one central place.

If state was inside individual components (Light or Grid):

Each component would manage its own part of the board

You could NOT reconstruct previous versions

Undo would be impossible

By lifting all state into Game.jsx, we maintain:

One source of truth

A full history array

The ability to jump backward or forward in time

Thus, lifting state up is essential for implementing undo.

2. Importance of immutability when updating the lights array.

React detects changes using reference comparison.
If we mutate the original array:

lights[i] = !lights[i];   // ❌ Incorrect


Then:

React will NOT detect an update

UI will NOT re-render

Undo history becomes corrupted

All past states will point to the same modified array

Correct approach:

const newLights = [...lights];   // clone
newLights[i] = !newLights[i];


This ensures:

React re-renders correctly

Undo works

History remains accurate

3. How did you structure your components? Discuss the flow of props and state.
Component Roles

Game.jsx → Holds ALL state and logic

Grid.jsx → Displays 5×5 board

Light.jsx → Single clickable tile

App.jsx → Renders Game

Data Flow

Top-down via props:

Game → Grid → Light


Each Light receives:

isLit

onClick()

Bottom-up via events:

Light → Grid → Game (updates state)


This ensures predictable state flow and clear separation of concerns.

4. Most challenging part of the toggle logic and improvements.
Challenges:

Correctly calculating neighbors

Avoiding diagonal toggles

Preventing index wrap-around (row boundaries)

Handling edge cases (first/last row and column)

Potential Improvements:

Add animations for smoother toggles

Add difficulty settings

Add sound feedback

Add an automatic puzzle solver

Add a timer or scoring system

Add dark/light mode support

