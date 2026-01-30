import React from 'react';
import './ProgressBar.css';

const ProgressBar = ({ current, total, showLabel = true }) => {
  const percentage = Math.min(Math.round((current / total) * 100), 100);
  const isComplete = current >= total;
  
  return (
    <div className="progress-container">
      <div className="progress-bar">
        <div 
          className={`progress-fill ${isComplete ? 'complete' : 'incomplete'}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel && (
        <span className="progress-label">
          {current}/{total}
        </span>
      )}
    </div>
  );
};

export default ProgressBar;
