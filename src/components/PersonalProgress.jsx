import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import './PersonalProgress.css';

const PersonalProgress = ({ memberId }) => {
  const tasks = useSelector(state => state.members.tasks);
  const members = useSelector(state => state.members.members);

  const member = members.find(m => m.id === memberId);
  const memberTasks = tasks.filter(t => t.memberId === memberId);

  // Calculate personal statistics
  const stats = useMemo(() => {
    const totalTasks = memberTasks.length;
    const completedTasks = memberTasks.filter(t => t.completed).length;
    const activeTasks = memberTasks.filter(t => !t.completed).length;
    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    // Average progress of active tasks
    const activeMemberTasks = memberTasks.filter(t => !t.completed);
    const avgProgress = activeMemberTasks.length > 0
      ? Math.round(activeMemberTasks.reduce((sum, t) => sum + t.progress, 0) / activeMemberTasks.length)
      : 100;

    // Task progress breakdown
    const tasksByProgress = {
      notStarted: memberTasks.filter(t => !t.completed && t.progress === 0).length,
      inProgress: memberTasks.filter(t => !t.completed && t.progress > 0 && t.progress < 100).length,
      almostDone: memberTasks.filter(t => !t.completed && t.progress >= 100).length,
      completed: completedTasks,
    };

    return {
      totalTasks,
      completedTasks,
      activeTasks,
      completionRate,
      avgProgress,
      tasksByProgress,
    };
  }, [memberTasks]);

  const progressBuckets = [
    { label: 'Not Started', value: stats.tasksByProgress.notStarted, color: '#ef4444' },
    { label: 'In Progress', value: stats.tasksByProgress.inProgress, color: '#f59e0b' },
    { label: 'Almost Done', value: stats.tasksByProgress.almostDone, color: '#10b981' },
    { label: 'Completed', value: stats.tasksByProgress.completed, color: '#3b82f6' },
  ];

  return (
    <div className="personal-progress">
      <h3 className="progress-title">Personal Progress</h3>

      {/* Main Progress Circle */}
      <div className="progress-circle-container">
        <div className="progress-circle">
          <svg viewBox="0 0 120 120" className="progress-svg">
            <circle cx="60" cy="60" r="50" className="progress-bg"></circle>
            <circle
              cx="60"
              cy="60"
              r="50"
              className="progress-fill"
              style={{
                strokeDasharray: `${(stats.completionRate / 100) * 314} 314`,
              }}
            ></circle>
          </svg>
          <span className="progress-value">
            <strong>{stats.completionRate}%</strong>
            <small>Complete</small>
          </span>
        </div>
      </div>

      {/* Task Summary */}
      <div className="task-summary">
        <div className="summary-item">
          <span className="summary-label">Total</span>
          <span className="summary-count">{stats.totalTasks}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Active</span>
          <span className="summary-count active">{stats.activeTasks}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Done</span>
          <span className="summary-count done">{stats.completedTasks}</span>
        </div>
      </div>

      {/* Task Distribution Bars */}
      <div className="progress-distribution">
        <h4 className="distribution-title">Task Status</h4>
        {progressBuckets.map((bucket) => (
          <div key={bucket.label} className="progress-item">
            <div className="progress-header">
              <span className="progress-label">{bucket.label}</span>
              <span className="progress-count">{bucket.value}</span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-bar-fill"
                style={{
                  width: `${Math.max((bucket.value / Math.max(stats.totalTasks, 1)) * 100, 5)}%`,
                  backgroundColor: bucket.color,
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {/* Average Progress of Active Tasks */}
      {stats.activeTasks > 0 && (
        <div className="avg-progress">
          <h4 className="avg-progress-title">Active Tasks Progress</h4>
          <div className="avg-progress-bar-container">
            <div className="avg-progress-label">
              <span>Average Progress</span>
              <span className="avg-progress-value">{stats.avgProgress}%</span>
            </div>
            <div className="avg-progress-bar">
              <div
                className="avg-progress-bar-fill"
                style={{
                  width: `${stats.avgProgress}%`,
                  backgroundColor: stats.avgProgress >= 75 ? '#10b981' : stats.avgProgress >= 50 ? '#f59e0b' : '#ef4444',
                }}
              ></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PersonalProgress;
