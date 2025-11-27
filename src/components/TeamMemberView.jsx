import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateMemberStatus } from '../redux/slices/membersSlice';
import StatusSelector from './StatusSelector';
import TaskList from './TaskList';
import PersonalProgress from './PersonalProgress';
import './TeamMemberView.css';

const TeamMemberView = () => {
  const dispatch = useDispatch();
  const currentUserId = useSelector(state => state.role.currentUserId);
  const members = useSelector(state => state.members.members);
  const tasks = useSelector(state => state.members.tasks);

  // Get current user
  const currentUser = members.find(m => m.id === currentUserId) || members[0];

  // Get current user's tasks
  const myTasks = tasks.filter(t => t.memberId === currentUser?.id);
  const activeTasks = myTasks.filter(t => !t.completed);
  const completedTasks = myTasks.filter(t => t.completed);

  // Handle status change
  const handleStatusChange = (status) => {
    if (currentUser) {
      dispatch(updateMemberStatus({ memberId: currentUser.id, status }));
    }
  };

  return (
    <div className="team-member-view">
      {/* User Profile Section */}
      <div className="profile-section">
        <div className="profile-card">
          {currentUser && (
            <>
              <img src={currentUser.avatar} alt={currentUser.name} className="profile-avatar" />
              <div className="profile-info">
                <h2>{currentUser.name}</h2>
                <p className="profile-email">{currentUser.email}</p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Status Selector */}
      <StatusSelector
        onStatusChange={handleStatusChange}
        currentStatus={currentUser?.status || 'Offline'}
      />

      {/* Personal Progress */}
      {currentUser && <PersonalProgress memberId={currentUser.id} />}

      {/* Tasks Summary */}
      <div className="tasks-summary">
        <div className="summary-card">
          <span className="summary-label">Total Tasks</span>
          <span className="summary-value">{myTasks.length}</span>
        </div>
        <div className="summary-card">
          <span className="summary-label">Active Tasks</span>
          <span className="summary-value">{activeTasks.length}</span>
        </div>
        <div className="summary-card">
          <span className="summary-label">Completed</span>
          <span className="summary-value">{completedTasks.length}</span>
        </div>
        <div className="summary-card">
          <span className="summary-label">Completion Rate</span>
          <span className="summary-value">
            {myTasks.length > 0 ? Math.round((completedTasks.length / myTasks.length) * 100) : 0}%
          </span>
        </div>
      </div>

      {/* Active Tasks */}
      <div className="tasks-section">
        <h3>Active Tasks ({activeTasks.length})</h3>
        {activeTasks.length > 0 ? (
          <TaskList tasks={activeTasks} members={members} />
        ) : (
          <div className="no-tasks">
            <p>No active tasks.</p>
          </div>
        )}
      </div>

      {/* Completed Tasks */}
      {completedTasks.length > 0 && (
        <div className="tasks-section">
          <h3>Completed Tasks ({completedTasks.length})</h3>
          <TaskList tasks={completedTasks} members={members} />
        </div>
      )}
    </div>
  );
};

export default TeamMemberView;
