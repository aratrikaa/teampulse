import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setRole } from '../redux/slices/roleSlice';
import './Header.css';

const Header = () => {
  const dispatch = useDispatch();
  const { currentRole, currentUser } = useSelector(state => state.role);

  const toggleRole = () => {
    const newRole = currentRole === 'lead' ? 'member' : 'lead';
    dispatch(setRole(newRole));
  };

  return (
    <header className="header">
      <div className="header-left">
        <h1 className="header-title">Team Pulse Dashboard</h1>
      </div>
      <div className="header-right">
        <div className="user-info">
          <span className="user-name">{currentUser}</span>
          <span className={`role-badge ${currentRole}`}>
            {currentRole === 'lead' ? 'Team Lead' : 'Team Member'}
          </span>
        </div>
        <button className="toggle-role-btn" onClick={toggleRole} title="Switch role">
          {currentRole === 'lead' ? 'Switch to Member' : 'Switch to Lead'}
        </button>
      </div>
    </header>
  );
};

export default Header;
