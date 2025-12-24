import React from 'react';
import './RollHistory.css';

const RollHistory = ({ history }) => {
  if (history.length === 0) {
    return (
      <div className="roll-history">
        <h3>Roll History</h3>
        <p>No rolls yet</p>
      </div>
    );
  }

  return (
    <div className="roll-history">
      <h3>Roll History (Last 8)</h3>
      <div className="history-list">
        {history.map((entry, index) => (
          <div key={index} className="history-entry">
            <span className="player-name">{entry.playerName}</span>
            <span className="roll-value">rolled {entry.roll}</span>
            <span className="total-score">Total: {entry.total}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RollHistory;