import React, { useState } from "react";
import Player from "../Player/Player.jsx";
import RollHistory from "../RollHistory/RollHistory.jsx";
import Dice from "../Dice/Dice.jsx";
import "./DiceGame.css";

// Helper function moved directly into this file
const createInitialPlayers = () => [
  { id: 1, name: "Player 1", score: 0 },
  { id: 2, name: "Player 2", score: 0 },
];

const DiceGamePage = () => {
  const [players, setPlayers] = useState(createInitialPlayers);
  const [activePlayerIndex, setActivePlayerIndex] = useState(0);
  const [targetScore, setTargetScore] = useState(50);
  const [message, setMessage] = useState("Click the dice to start the game!");
  const [isGameOver, setIsGameOver] = useState(false);
  const [rollHistory, setRollHistory] = useState([]);

  const maxPlayers = 6;
  const minPlayers = 2;

  const handleRoll = (roll) => {
    if (players.length === 0 || isGameOver) return;

    const updatedPlayers = players.map((player, index) =>
      index === activePlayerIndex
        ? { ...player, score: player.score + roll }
        : player
    );

    const currentPlayer = updatedPlayers[activePlayerIndex];
    const newTotal = currentPlayer.score;

    const historyEntry = {
      playerId: currentPlayer.id,
      playerName: currentPlayer.name || `Player ${activePlayerIndex + 1}`,
      roll,
      total: newTotal,
    };

    setPlayers(updatedPlayers);
    setRollHistory((prev) => [historyEntry, ...prev].slice(0, 8));

    if (newTotal >= targetScore) {
      setIsGameOver(true);
      setMessage(`🎉 ${currentPlayer.name} wins with ${newTotal} points! 🎉`);
      return;
    }

    const nextIndex = (activePlayerIndex + 1) % updatedPlayers.length;
    const nextPlayer = updatedPlayers[nextIndex];

    setActivePlayerIndex(nextIndex);
    setMessage(
      `${currentPlayer.name} rolled ${roll} (Total: ${newTotal}). Now it's ${nextPlayer.name}'s turn.`
    );
  };

  const handleResetScores = () => {
    setPlayers((prevPlayers) =>
      prevPlayers.map((player) => ({ ...player, score: 0 }))
    );
    setActivePlayerIndex(0);
    setIsGameOver(false);
    setRollHistory([]);
    setMessage("Game reset! Click the dice to play again.");
  };

  const addPlayer = () => {
    if (players.length < maxPlayers) {
      const newPlayer = {
        id: Date.now(),
        name: `Player ${players.length + 1}`,
        score: 0
      };
      setPlayers([...players, newPlayer]);
    }
  };

  const removePlayer = (playerId) => {
    if (players.length > minPlayers) {
      setPlayers(players.filter(player => player.id !== playerId));
      setActivePlayerIndex(0);
    }
  };

  const updatePlayerName = (playerId, newName) => {
    setPlayers(players.map(player => 
      player.id === playerId ? { ...player, name: newName } : player
    ));
  };

  return (
    <div className="dice-game">
      <div className="game-header">
        <h2>🎲 Dice Game - First to {targetScore} wins! 🎲</h2>
        <div className="game-controls">
          <label htmlFor="target-score">Target Score:</label>
          <input
            id="target-score"
            type="number"
            min="10"
            max="200"
            value={targetScore}
            onChange={(e) => setTargetScore(Number(e.target.value))}
            disabled={isGameOver}
            className="target-input"
          />
          <button onClick={addPlayer} disabled={players.length >= maxPlayers || isGameOver}>
            Add Player ({players.length}/{maxPlayers})
          </button>
          <button onClick={handleResetScores}>Reset Game</button>
        </div>
      </div>

      <div className="game-content">
        <div className="players-section">
          <h3>Players</h3>
          <div className="players-list">
            {players.map((player, index) => (
              <Player
                key={player.id}
                player={player}
                isActive={index === activePlayerIndex}
                onRemove={removePlayer}
                onUpdateName={updatePlayerName}
                canRemove={players.length > minPlayers}
              />
            ))}
          </div>
        </div>

        <div className="game-actions">
          <div className="dice-section">
            <h3>
              {isGameOver 
                ? "Game Over!" 
                : `${players[activePlayerIndex]?.name}'s Turn`
              }
            </h3>
            
            <Dice onRoll={handleRoll} disabled={isGameOver} />
            
            <div className="game-message">{message}</div>
          </div>
        </div>

        <RollHistory history={rollHistory} />
      </div>
    </div>
  );
};

export default DiceGamePage;