import React from 'react';
import { useDispatch } from 'react-redux';
import { updateTaskProgress, removeTask } from '../redux/slices/membersSlice';
import './TaskList.css';

const TaskList = ({ tasks, showMemberName = false, members = [] }) => {
  const dispatch = useDispatch();

  const getMemberName = (memberId) => {
    const member = members.find(m => m.id === memberId);
    return member ? member.name : 'Unknown';
  };

  const handleProgressChange = (taskId, delta) => {
    dispatch(updateTaskProgress({ taskId, delta }));
  };

  const handleRemoveTask = (taskId) => {
    dispatch(removeTask(taskId));
  };

  const getProgressColor = (progress) => {
    if (progress < 33) return '#ef4444';
    if (progress < 66) return '#f59e0b';
    return '#10b981';
  };

  if (tasks.length === 0) {
    return (
      <div className="task-list empty">
        <p>No tasks assigned yet.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map(task => (
        <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
          <div className="task-header">
            <div className="task-title-section">
              <h4 className="task-title">{task.title}</h4>
              {showMemberName && (
                <span className="task-member">👤 {getMemberName(task.memberId)}</span>
              )}
            </div>
            <button
              className="delete-btn"
              onClick={() => handleRemoveTask(task.id)}
              title="Delete task"
            >
              ✕
            </button>
          </div>

          <div className="task-meta">
            <span className="due-date">📅 Due: {new Date(task.dueDate).toLocaleDateString()}</span>
            {task.completed && <span className="completed-badge">✓ Completed</span>}
          </div>

          <div className="progress-section">
            <div className="progress-info">
              <span className="progress-label">Progress</span>
              <span className="progress-percent">{task.progress}%</span>
            </div>
            <div className="progress-bar-container">
              <div
                className="progress-bar"
                style={{
                  width: `${task.progress}%`,
                  backgroundColor: getProgressColor(task.progress),
                }}
              ></div>
            </div>
            <div className="progress-controls">
              <button
                className="progress-btn minus"
                onClick={() => handleProgressChange(task.id, -10)}
                disabled={task.progress === 0}
                title="Decrease progress by 10%"
              >
                −
              </button>
              <button
                className="progress-btn plus"
                onClick={() => handleProgressChange(task.id, 10)}
                disabled={task.progress === 100}
                title="Increase progress by 10%"
              >
                +
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
