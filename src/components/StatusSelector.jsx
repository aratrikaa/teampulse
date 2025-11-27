import React from 'react';
import './StatusSelector.css';

const StatusSelector = ({ onStatusChange, currentStatus }) => {
  const statuses = ['Working', 'Break', 'Meeting', 'Offline'];
  const statusIndicators = {
    Working: '●',
    Break: '◑',
    Meeting: '◆',
    Offline: '○',
  };

  return (
    <div className="status-selector">
      <h3>Update Your Status</h3>
      <div className="status-buttons">
        {statuses.map(status => (
          <button
            key={status}
            className={`status-btn ${currentStatus === status ? 'active' : ''}`}
            onClick={() => onStatusChange(status)}
            title={status}
          >
            <span className="status-icon">{statusIndicators[status]}</span>
            <span className="status-text">{status}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default StatusSelector;
