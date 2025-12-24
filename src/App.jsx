import React from 'react';
import DiceGame from './components/DiceGame/DiceGame.jsx';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Dice Game</h1>
      </header>
      <main>
        <DiceGame />
      </main>
    </div>
  );
}

export default App;