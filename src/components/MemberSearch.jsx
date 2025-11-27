import React, { useState, useMemo } from 'react';
import { useSelector } from 'react-redux';
import './MemberSearch.css';

const MemberSearch = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMemberId, setSelectedMemberId] = useState(null);
  const members = useSelector(state => state.members.members);
  const tasks = useSelector(state => state.members.tasks);

  // Filter members based on search query
  const filteredMembers = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return members.filter(member =>
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.email.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, members]);

  // Get selected member details
  const selectedMember = selectedMemberId 
    ? members.find(m => m.id === selectedMemberId)
    : null;

  // Calculate member statistics
  const memberStats = useMemo(() => {
    if (!selectedMember) return null;

    const memberTasks = tasks.filter(t => t.memberId === selectedMember.id);
    const completedTasks = memberTasks.filter(t => t.completed).length;
    const activeTasks = memberTasks.filter(t => !t.completed).length;
    const completionRate = memberTasks.length > 0 
      ? Math.round((completedTasks / memberTasks.length) * 100)
      : 0;

    const avgProgress = activeTasks > 0
      ? Math.round(
          memberTasks
            .filter(t => !t.completed)
            .reduce((sum, t) => sum + t.progress, 0) / activeTasks
        )
      : 100;

    return {
      totalTasks: memberTasks.length,
      completedTasks,
      activeTasks,
      completionRate,
      avgProgress,
    };
  }, [selectedMember, tasks]);

  const getStatusColor = (status) => {
    const colors = {
      Working: '#10b981',
      Break: '#f59e0b',
      Meeting: '#3b82f6',
      Offline: '#9ca3af',
    };
    return colors[status] || '#9ca3af';
  };

  return (
    <div className="member-search">
      <div className="search-container">
        <input
          type="text"
          placeholder="Search members..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setSelectedMemberId(null);
          }}
          className="search-input"
        />
        {searchQuery && (
          <button
            className="search-clear"
            onClick={() => {
              setSearchQuery('');
              setSelectedMemberId(null);
            }}
            title="Clear search"
          >
            ✕
          </button>
        )}
      </div>

      {/* Search Results */}
      {searchQuery && filteredMembers.length > 0 && !selectedMemberId && (
        <div className="search-results">
          {filteredMembers.map(member => (
            <button
              key={member.id}
              className="member-result-item"
              onClick={() => setSelectedMemberId(member.id)}
            >
              <img src={member.avatar} alt={member.name} className="result-avatar" />
              <div className="result-info">
                <div className="result-name">{member.name}</div>
                <div className="result-email">{member.email}</div>
              </div>
              <div className="result-status" style={{ backgroundColor: getStatusColor(member.status) }}></div>
            </button>
          ))}
        </div>
      )}

      {/* Member Details and Progress - Full Screen Modal */}
      {selectedMember && memberStats && (
        <>
          <div 
            className="modal-backdrop"
            onClick={() => {
              setSelectedMemberId(null);
              setSearchQuery('');
            }}
          ></div>
          <div className="member-details">
            <button
              className="back-button"
              onClick={() => {
                setSelectedMemberId(null);
                setSearchQuery('');
              }}
            >
              ← Back to Dashboard
            </button>

          <div className="detail-header">
            <img src={selectedMember.avatar} alt={selectedMember.name} className="detail-avatar" />
            <div className="detail-info">
              <h4 className="detail-name">{selectedMember.name}</h4>
              <p className="detail-email">{selectedMember.email}</p>
              <div className="detail-status">
                <span
                  className="status-dot"
                  style={{ backgroundColor: getStatusColor(selectedMember.status) }}
                ></span>
                <span className="status-text">{selectedMember.status}</span>
              </div>
              <div className="working-position">
                <span className="position-label">Working Position:</span>
                <span className="position-value">{selectedMember.position || 'N/A'}</span>
              </div>
            </div>
          </div>

          {/* Progress Stats */}
          <div className="detail-stats">
            <div className="stat-item">
              <span className="stat-label">Total Tasks</span>
              <span className="stat-value">{memberStats.totalTasks}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Completed</span>
              <span className="stat-value completed">{memberStats.completedTasks}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Active</span>
              <span className="stat-value active">{memberStats.activeTasks}</span>
            </div>
          </div>

          {/* Completion Rate */}
          <div className="completion-section">
            <div className="completion-header">
              <span className="completion-label">Completion Rate</span>
              <span className="completion-percent">{memberStats.completionRate}%</span>
            </div>
            <div className="completion-bar">
              <div
                className="completion-bar-fill"
                style={{ width: `${memberStats.completionRate}%` }}
              ></div>
            </div>
          </div>

          {/* Average Progress */}
          {memberStats.activeTasks > 0 && (
            <div className="avg-progress-section">
              <div className="avg-progress-header">
                <span className="avg-progress-label">Active Task Progress</span>
                <span className="avg-progress-percent">{memberStats.avgProgress}%</span>
              </div>
              <div className="avg-progress-bar">
                <div
                  className="avg-progress-bar-fill"
                  style={{
                    width: `${memberStats.avgProgress}%`,
                    backgroundColor:
                      memberStats.avgProgress >= 75
                        ? '#10b981'
                        : memberStats.avgProgress >= 50
                        ? '#f59e0b'
                        : '#ef4444',
                  }}
                ></div>
              </div>
            </div>
          )}
          </div>
        </>
      )}

      {/* No Results */}
      {searchQuery && filteredMembers.length === 0 && !selectedMemberId && (
        <div className="no-results">
          <p>No members found</p>
        </div>
      )}
    </div>
  );
};

export default MemberSearch;
