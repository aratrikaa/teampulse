import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setMembers } from '../redux/slices/membersSlice';
import { setCurrentUser } from '../redux/slices/roleSlice';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import TeamLeadView from '../components/TeamLeadView';
import TeamMemberView from '../components/TeamMemberView';
import { fetchSimulatedTeamMembers } from '../utils/teamService';
import './Dashboard.css';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { currentRole } = useSelector(state => state.role);
  const members = useSelector(state => state.members.members);

  // Initialize team members on component mount
  useEffect(() => {
    const initializeTeamMembers = async () => {
      const teamMembers = await fetchSimulatedTeamMembers();
      dispatch(setMembers(teamMembers));
      
      // Set the first member (lead) as current user
      if (teamMembers.length > 0) {
        dispatch(setCurrentUser({ name: teamMembers[0].name, id: teamMembers[0].id }));
      }
    };

    if (members.length === 0) {
      initializeTeamMembers();
    }
  }, [dispatch, members.length]);

  return (
    <div className="dashboard">
      <Header />
      <div className="dashboard-container">
        <Sidebar currentRole={currentRole} />
        <main className="dashboard-content">
          {currentRole === 'lead' ? <TeamLeadView /> : <TeamMemberView />}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
