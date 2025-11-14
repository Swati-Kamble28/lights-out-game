// src/components/Game.jsx

import React, { useState } from "react";
import Grid from "./Grid";

const GRID_SIZE = 5;

// Create a random board
function createRandomBoard(probabilityLit = 0.5) {
  return Array.from({ length: GRID_SIZE * GRID_SIZE }, () =>
    Math.random() < probabilityLit
  );
}

// Empty board
function createEmptyBoard() {
  return Array(GRID_SIZE * GRID_SIZE).fill(false);
}

// Check win
function checkWin(lights) {
  return lights.every((cell) => !cell);
}

// Neighbor indices
function getNeighborIndices(index) {
  const row = Math.floor(index / GRID_SIZE);
  const col = index % GRID_SIZE;

  const neighbors = [index]; // itself

  if (row > 0) neighbors.push((row - 1) * GRID_SIZE + col);
  if (row < GRID_SIZE - 1) neighbors.push((row + 1) * GRID_SIZE + col);
  if (col > 0) neighbors.push(row * GRID_SIZE + (col - 1));
  if (col < GRID_SIZE - 1) neighbors.push(row * GRID_SIZE + (col + 1));

  return neighbors;
}

// Toggle logic
function toggleBoardAt(index, lights) {
  const newLights = [...lights];
  const indices = getNeighborIndices(index);

  indices.forEach((i) => {
    newLights[i] = !newLights[i];
  });

  return newLights;
}

// ------------------ GAME COMPONENT ------------------
export default function Game() {   //  <<<<<< THIS MUST BE HERE
  const [history, setHistory] = useState([createRandomBoard()]);
  const [currentMove, setCurrentMove] = useState(0);

  const currentLights = history[currentMove];
  const movesCount = currentMove;
  const isWon = checkWin(currentLights);

  function handleLightClick(index) {
    if (isWon) return;

    const newBoard = toggleBoardAt(index, currentLights);

    const newHistory = history.slice(0, currentMove + 1);
    newHistory.push(newBoard);

    setHistory(newHistory);
    setCurrentMove(newHistory.length - 1);
  }

  function handleReset() {
    setHistory([createEmptyBoard()]);
    setCurrentMove(0);
  }

  function handleNewRandomGame() {
    setHistory([createRandomBoard()]);
    setCurrentMove(0);
  }

  function handleUndo() {
    if (currentMove === 0) return;
    setCurrentMove(currentMove - 1);
  }

  return (
    <div className="game">
      <h1>Lights Out</h1>

      <Grid lights={currentLights} onLightClick={handleLightClick} />

      <div className="game-info">
        {isWon ? (
          <p className="status win">🎉 You Win in {movesCount} moves! 🎉</p>
        ) : (
          <p className="status">Moves: {movesCount}</p>
        )}

        <div className="buttons">
          <button onClick={handleUndo} disabled={currentMove === 0}>
            Undo
          </button>
          <button onClick={handleReset}>Reset (All Off)</button>
          <button onClick={handleNewRandomGame}>New Random Game</button>
        </div>
      </div>
    </div>
  );
}
