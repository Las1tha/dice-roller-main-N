import React, { useState } from 'react';
import './Player.css';

const Player = ({ player, isActive, onRemove, onUpdateName, canRemove }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(player.name);

  const handleNameSubmit = () => {
    if (tempName.trim()) {
      onUpdateName(player.id, tempName.trim());
    }
    setIsEditing(false);
  };

  return (
    <div className={`player ${isActive ? 'active' : ''}`}>
      <div className="player-header">
        {isEditing ? (
          <input
            type="text"
            value={tempName}
            onChange={(e) => setTempName(e.target.value)}
            onBlur={handleNameSubmit}
            onKeyPress={(e) => e.key === 'Enter' && handleNameSubmit()}
            autoFocus
          />
        ) : (
          <span 
            className="player-name" 
            onClick={() => setIsEditing(true)}
          >
            {player.name}
          </span>
        )}
        {canRemove && (
          <button 
            className="remove-player"
            onClick={() => onRemove(player.id)}
          >
            ×
          </button>
        )}
      </div>
      <div className="player-score">Score: {player.score}</div>
      {isActive && <div className="active-indicator">Your turn!</div>}
    </div>
  );
};

export default Player;