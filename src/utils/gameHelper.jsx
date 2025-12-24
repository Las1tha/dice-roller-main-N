export const createInitialPlayers = () => [
  { id: 1, name: "Player 1", score: 0 },
  { id: 2, name: "Player 2", score: 0 },
];

export const rollDice = () => Math.floor(Math.random() * 6) + 1;

export const checkWinner = (players, targetScore) => {
  return players.find(player => player.score >= targetScore);
};