import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import './ProgressReport.css';

const ProgressReport = () => {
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

    // Member productivity (tasks per member)
    const memberProductivity = members.map(member => {
      const memberTasks = tasks.filter(t => t.memberId === member.id);
      const memberCompleted = memberTasks.filter(t => t.completed).length;
      return {
        name: member.name,
        total: memberTasks.length,
        completed: memberCompleted,
        active: memberTasks.length - memberCompleted,
        rate: memberTasks.length > 0 ? Math.round((memberCompleted / memberTasks.length) * 100) : 0,
      };
    }).sort((a, b) => b.rate - a.rate);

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
      memberProductivity,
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
    <div className="progress-report">
      {/* Key Metrics */}
      <div className="metrics-grid">
        <div className="metric-card">
          <span className="metric-label">Total Tasks</span>
          <span className="metric-value">{stats.totalTasks}</span>
          <div className="metric-bar">
            <div className="metric-bar-fill" style={{ width: '100%', backgroundColor: '#3b82f6' }}></div>
          </div>
        </div>

        <div className="metric-card">
          <span className="metric-label">Completed</span>
          <span className="metric-value">{stats.completedTasks}</span>
          <div className="metric-bar">
            <div
              className="metric-bar-fill"
              style={{
                width: `${(stats.completedTasks / Math.max(stats.totalTasks, 1)) * 100}%`,
                backgroundColor: '#10b981',
              }}
            ></div>
          </div>
        </div>

        <div className="metric-card">
          <span className="metric-label">Active</span>
          <span className="metric-value">{stats.activeTasks}</span>
          <div className="metric-bar">
            <div
              className="metric-bar-fill"
              style={{
                width: `${(stats.activeTasks / Math.max(stats.totalTasks, 1)) * 100}%`,
                backgroundColor: '#f59e0b',
              }}
            ></div>
          </div>
        </div>

        <div className="metric-card highlight">
          <span className="metric-label">Completion Rate</span>
          <span className="metric-value">{stats.completionRate}%</span>
          <div className="metric-bar">
            <div
              className="metric-bar-fill"
              style={{ width: `${stats.completionRate}%`, backgroundColor: '#3b82f6' }}
            ></div>
          </div>
        </div>
      </div>

      {/* Status Distribution */}
      <div className="report-section">
        <h3 className="section-title">Team Status</h3>
        <div className="status-distribution">
          {Object.entries(stats.statusDistribution).map(([status, count]) => (
            <div key={status} className="status-item">
              <div className="status-header">
                <span className="status-indicator" style={{ backgroundColor: statusColors[status] }}></span>
                <span className="status-name">{status}</span>
              </div>
              <div className="status-bar">
                <div
                  className="status-bar-fill"
                  style={{
                    width: `${(count / stats.teamSize) * 100}%`,
                    backgroundColor: statusColors[status],
                  }}
                ></div>
              </div>
              <span className="status-count">{count} members</span>
            </div>
          ))}
        </div>
      </div>

      {/* Average Task Progress */}
      <div className="report-section">
        <h3 className="section-title">Average Task Progress</h3>
        <div className="progress-ring-container">
          <div className="progress-ring">
            <svg viewBox="0 0 120 120" className="progress-svg">
              <circle cx="60" cy="60" r="50" className="progress-bg"></circle>
              <circle
                cx="60"
                cy="60"
                r="50"
                className="progress-fill"
                style={{
                  strokeDasharray: `${(stats.avgProgress / 100) * 314} 314`,
                }}
              ></circle>
            </svg>
            <span className="progress-percentage">{stats.avgProgress}%</span>
          </div>
        </div>
      </div>

      {/* Member Productivity Ranking */}
      <div className="report-section">
        <h3 className="section-title">Member Productivity</h3>
        <div className="productivity-table">
          <div className="table-header">
            <span className="col-name">Member</span>
            <span className="col-metric">Tasks</span>
            <span className="col-metric">Completed</span>
            <span className="col-metric">Rate</span>
          </div>
          {stats.memberProductivity.map((member, idx) => (
            <div key={idx} className="table-row">
              <span className="col-name">{member.name}</span>
              <span className="col-metric">{member.total}</span>
              <span className="col-metric">
                <span className="completed-badge">{member.completed}</span>
              </span>
              <span className="col-metric">
                <div className="rate-bar">
                  <div
                    className="rate-bar-fill"
                    style={{
                      width: `${member.rate}%`,
                      backgroundColor: member.rate >= 75 ? '#10b981' : member.rate >= 50 ? '#f59e0b' : '#ef4444',
                    }}
                  ></div>
                </div>
                <span className="rate-text">{member.rate}%</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProgressReport;
