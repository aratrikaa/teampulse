import React from 'react';
import './MemberCard.css';

const MemberCard = ({ member, activeTasks, onClick }) => {
  const statusColors = {
    Working: '#10b981',
    Break: '#f59e0b',
    Meeting: '#3b82f6',
    Offline: '#6b7280',
  };

  const statusEmojis = {
    Working: '💼',
    Break: '☕',
    Meeting: '🤝',
    Offline: '🌙',
  };

  return (
    <div className="member-card" onClick={onClick}>
      <img src={member.avatar} alt={member.name} className="member-avatar" />
      <div className="member-info">
        <h4 className="member-name">{member.name}</h4>
        <p className="member-email">{member.email}</p>
        <div className="member-status">
          <span
            className="status-dot"
            style={{ backgroundColor: statusColors[member.status] }}
          ></span>
          <span className="status-text">
            {statusEmojis[member.status]} {member.status}
          </span>
        </div>
      </div>
      <div className="member-tasks">
        <span className="task-count">{activeTasks}</span>
        <span className="task-label">Active Tasks</span>
      </div>
    </div>
  );
};

export default MemberCard;
