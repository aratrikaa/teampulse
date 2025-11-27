import React, { useState } from 'react';
import MemberSearch from './MemberSearch';
import './Sidebar.css';

const Sidebar = ({ currentRole }) => {
  const [isOpen, setIsOpen] = useState(true);

  const leadMenuItems = [
    { id: 'overview', label: 'Overview', icon: '▪' },
    { id: 'team', label: 'Team Status', icon: '◆' },
    { id: 'tasks', label: 'All Tasks', icon: '▬' },
    { id: 'assignments', label: 'Assign Tasks', icon: '✦' },
    { id: 'analytics', label: 'Analytics', icon: '▲' },
  ];

  const memberMenuItems = [
    { id: 'overview', label: 'My Dashboard', icon: '▪' },
    { id: 'tasks', label: 'My Tasks', icon: '▬' },
    { id: 'status', label: 'Set Status', icon: '◆' },
    { id: 'progress', label: 'Progress', icon: '▲' },
  ];

  const menuItems = currentRole === 'lead' ? leadMenuItems : memberMenuItems;

  return (
    <>
      {/* Sidebar */}
      <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <span className="logo-icon">✦</span>
            {isOpen && <span className="logo-text">Team Pulse</span>}
          </div>
          <button
            className="sidebar-toggle"
            onClick={() => setIsOpen(!isOpen)}
            title="Toggle sidebar"
          >
            {isOpen ? '◀' : '▶'}
          </button>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map(item => (
            <a
              key={item.id}
              href="#"
              className="nav-item"
              title={item.label}
              onClick={(e) => e.preventDefault()}
            >
              <span className="nav-icon">{item.icon}</span>
              {isOpen && <span className="nav-label">{item.label}</span>}
            </a>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-divider"></div>
          <div className="footer-section">
            <h4 className="footer-title">{isOpen ? 'Search Members' : 'Members'}</h4>
            {isOpen && <MemberSearch />}
          </div>
          <div className="sidebar-divider"></div>
          <div className="role-indicator">
            <span className="role-badge">{currentRole === 'lead' ? '●' : '○'}</span>
            {isOpen && (
              <span className="role-text">
                {currentRole === 'lead' ? 'Team Lead' : 'Member'}
              </span>
            )}
          </div>
        </div>
      </aside>

      {/* Mobile toggle button */}
      <button className="mobile-sidebar-toggle" onClick={() => setIsOpen(!isOpen)}>
        ☰
      </button>
    </>
  );
};

export default Sidebar;
