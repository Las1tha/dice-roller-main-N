import React, { useState, useEffect } from 'react';
import './Dice.css';

const Dice = ({ onRoll, disabled }) => {
  const [isRolling, setIsRolling] = useState(false);
  const [currentFace, setCurrentFace] = useState(1);

  const diceFaces = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];

  const handleRoll = () => {
    if (disabled || isRolling) return;

    setIsRolling(true);
    
    // Rolling animation - quickly cycle through faces
    let rollCount = 0;
    const rollInterval = setInterval(() => {
      setCurrentFace(Math.floor(Math.random() * 6) + 1);
      rollCount++;
      
      if (rollCount >= 10) { // Roll for about 1 second
        clearInterval(rollInterval);
        
        // Generate final result
        const finalRoll = Math.floor(Math.random() * 6) + 1;
        setCurrentFace(finalRoll);
        setIsRolling(false);
        
        // Call the parent's onRoll function
        onRoll(finalRoll);
      }
    }, 100);
  };

  return (
    <div className="dice-container">
      <div 
        className={`dice ${isRolling ? 'rolling' : ''} ${disabled ? 'disabled' : ''}`}
        onClick={handleRoll}
      >
        <span className="dice-face">
          {diceFaces[currentFace - 1]}
        </span>
      </div>
      <p className="dice-instruction">
        {disabled ? 'Game Over' : 'Click the dice to roll!'}
      </p>
    </div>
  );
};

export default Dice;