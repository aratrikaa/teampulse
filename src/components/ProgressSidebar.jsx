import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import './ProgressSidebar.css';

const ProgressSidebar = () => {
  const members = useSelector(state => state.members.members);
  const tasks = useSelector(state => state.members.tasks);

  // Calculate statistics
  const stats = useMemo(() => {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.completed).length;
    const activeTasks = tasks.filter(t => !t.completed).length;
    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    // Status distribution
    const statusDistribution = members.reduce((acc, member) => {
      acc[member.status] = (acc[member.status] || 0) + 1;
      return acc;
    }, {});

    // Average progress
    const avgProgress = tasks.length > 0
      ? Math.round(tasks.reduce((sum, t) => sum + t.progress, 0) / tasks.length)
      : 0;

    return {
      totalTasks,
      completedTasks,
      activeTasks,
      completionRate,
      statusDistribution,
      avgProgress,
      teamSize: members.length,
    };
  }, [members, tasks]);

  // Status colors for visual indicators
  const statusColors = {
    Working: '#10b981',
    Break: '#f59e0b',
    Meeting: '#3b82f6',
    Offline: '#9ca3af',
  };

  return (
    <div className="progress-sidebar">
      <div className="sidebar-section">
        <h3 className="sidebar-title">Progress Overview</h3>
        
        {/* Key Metrics */}
        <div className="metrics-compact">
          <div className="metric-item">
            <span className="metric-label">Completion</span>
            <span className="metric-percent">{stats.completionRate}%</span>
            <div className="metric-bar-small">
              <div
                className="metric-bar-fill"
                style={{ width: `${stats.completionRate}%`, backgroundColor: '#3b82f6' }}
              ></div>
            </div>
          </div>

          <div className="metric-item">
            <span className="metric-label">Total Tasks</span>
            <span className="metric-number">{stats.totalTasks}</span>
          </div>

          <div className="metric-item">
            <span className="metric-label">Completed</span>
            <span className="metric-number completed">{stats.completedTasks}</span>
          </div>

          <div className="metric-item">
            <span className="metric-label">Active</span>
            <span className="metric-number active">{stats.activeTasks}</span>
          </div>

          <div className="metric-item">
            <span className="metric-label">Avg Progress</span>
            <span className="metric-percent">{stats.avgProgress}%</span>
          </div>
        </div>
      </div>

      {/* Team Status */}
      <div className="sidebar-section">
        <h3 className="sidebar-title">Team Status</h3>
        <div className="status-list">
          {Object.entries(stats.statusDistribution).map(([status, count]) => (
            <div key={status} className="status-row">
              <div className="status-label-row">
                <span className="status-dot" style={{ backgroundColor: statusColors[status] }}></span>
                <span className="status-label">{status}</span>
              </div>
              <span className="status-count-badge">{count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Progress Ring */}
      <div className="sidebar-section">
        <div className="progress-ring-small">
          <svg viewBox="0 0 100 100" className="progress-svg-small">
            <circle cx="50" cy="50" r="40" className="progress-bg-small"></circle>
            <circle
              cx="50"
              cy="50"
              r="40"
              className="progress-fill-small"
              style={{
                strokeDasharray: `${(stats.avgProgress / 100) * 251} 251`,
              }}
            ></circle>
          </svg>
          <span className="progress-text-small">
            <strong>{stats.avgProgress}%</strong>
            <small>Progress</small>
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProgressSidebar;
