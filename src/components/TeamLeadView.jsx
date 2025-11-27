import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import MemberCard from './MemberCard';
import TaskForm from './TaskForm';
import TaskList from './TaskList';
import ProgressReport from './ProgressReport';
import ProgressSidebar from './ProgressSidebar';
import './TeamLeadView.css';

const TeamLeadView = () => {
  const members = useSelector(state => state.members.members);
  const tasks = useSelector(state => state.members.tasks);
  const [filterStatus, setFilterStatus] = useState('All');
  const [sortBy, setSortBy] = useState('activeTasks');

  // Get active tasks count for each member
  const getActiveTasks = (memberId) => {
    return tasks.filter(t => t.memberId === memberId && !t.completed).length;
  };

  // Filter members by status
  const filteredMembers = filterStatus === 'All'
    ? members
    : members.filter(m => m.status === filterStatus);

  // Sort members
  const sortedMembers = [...filteredMembers].sort((a, b) => {
    if (sortBy === 'activeTasks') {
      return getActiveTasks(b.id) - getActiveTasks(a.id);
    } else if (sortBy === 'name') {
      return a.name.localeCompare(b.name);
    }
    return 0;
  });

  // Calculate status summary
  const statusSummary = members.reduce((acc, member) => {
    acc[member.status] = (acc[member.status] || 0) + 1;
    return acc;
  }, {});

  const summaryText = Object.entries(statusSummary)
    .map(([status, count]) => `${count} ${status}`)
    .join(' · ');

  return (
    <div className="team-lead-view">
      <div className="lead-content-wrapper">
        <div className="lead-main-content">
          {/* Progress Report */}
          <ProgressReport />

          {/* Summary Section */}
          <div className="summary-section">
            <h2>Team Status Monitor</h2>
            <div className="summary-box">
              <p className="summary-text">{summaryText}</p>
            </div>
          </div>

          {/* Task Assignment Section */}
          <TaskForm />

          {/* Filters and Sorting */}
          <div className="controls-section">
            <div className="filter-group">
              <label htmlFor="status-filter">Filter by Status:</label>
              <select
                id="status-filter"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="All">All Members</option>
                <option value="Working">Working</option>
                <option value="Break">Break</option>
                <option value="Meeting">Meeting</option>
                <option value="Offline">Offline</option>
              </select>
            </div>

            <div className="sort-group">
              <label htmlFor="sort-by">Sort by:</label>
              <select
                id="sort-by"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="activeTasks">Active Tasks (High to Low)</option>
                <option value="name">Name (A-Z)</option>
              </select>
            </div>
          </div>

          {/* Members Grid */}
          <div className="members-grid">
            {sortedMembers.map(member => (
              <MemberCard
                key={member.id}
                member={member}
                activeTasks={getActiveTasks(member.id)}
              />
            ))}
          </div>

          {/* All Tasks Section */}
          <div className="all-tasks-section">
            <h2>All Assigned Tasks</h2>
            <TaskList tasks={tasks} showMemberName members={members} />
          </div>
        </div>

        {/* Progress Sidebar */}
        <div className="lead-sidebar">
          <ProgressSidebar />
        </div>
      </div>
    </div>
  );
};

export default TeamLeadView;
