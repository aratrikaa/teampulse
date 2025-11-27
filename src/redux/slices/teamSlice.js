import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  teams: [
    {
      id: '1',
      name: 'Frontend Team',
      members: [
        {
          id: '1',
          name: 'Alice aratrikason',
          email: 'alice@example.com',
          role: 'Senior Developer',
          status: 'active',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice',
          joinDate: '2023-01-15',
        },
        {
          id: '2',
          name: 'Bob Smith',
          email: 'bob@example.com',
          role: 'Developer',
          status: 'active',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob',
          joinDate: '2023-02-20',
        },
        {
          id: '3',
          name: 'Carol White',
          email: 'carol@example.com',
          role: 'Junior Developer',
          status: 'away',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Carol',
          joinDate: '2023-06-10',
        },
      ],
      createdAt: '2023-01-01',
    },
    {
      id: '2',
      name: 'Backend Team',
      members: [
        {
          id: '4',
          name: 'David Brown',
          email: 'david@example.com',
          role: 'Senior Developer',
          status: 'active',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
          joinDate: '2023-01-10',
        },
        {
          id: '5',
          name: 'Emma Davis',
          email: 'emma@example.com',
          role: 'Developer',
          status: 'active',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
          joinDate: '2023-03-15',
        },
      ],
      createdAt: '2023-01-05',
    },
  ],
  tasks: [
    {
      id: '1',
      title: 'Implement authentication',
      description: 'Set up JWT authentication for the application',
      assignedTo: '1',
      status: 'in-progress',
      priority: 'high',
      dueDate: '2024-12-20',
      createdAt: '2024-11-15',
    },
    {
      id: '2',
      title: 'Design database schema',
      description: 'Create normalized database schema',
      assignedTo: '4',
      status: 'completed',
      priority: 'high',
      dueDate: '2024-11-30',
      createdAt: '2024-11-01',
    },
    {
      id: '3',
      title: 'Code review process',
      description: 'Implement code review guidelines',
      assignedTo: '2',
      status: 'pending',
      priority: 'medium',
      dueDate: '2024-12-25',
      createdAt: '2024-11-10',
    },
  ],
  projects: [
    {
      id: '1',
      name: 'Dashboard V2',
      description: 'New dashboard with role-based features',
      status: 'in-progress',
      progress: 65,
      teamId: '1',
      startDate: '2024-10-01',
      endDate: '2025-01-31',
    },
    {
      id: '2',
      name: 'API Gateway',
      description: 'Scalable API gateway for microservices',
      status: 'in-progress',
      progress: 40,
      teamId: '2',
      startDate: '2024-11-01',
      endDate: '2025-02-28',
    },
  ],
};

const teamSlice = createSlice({
  name: 'team',
  initialState,
  reducers: {
    addMember: (state, action) => {
      const { teamId, member } = action.payload;
      const team = state.teams.find((t) => t.id === teamId);
      if (team) {
        team.members.push(member);
      }
    },
    removeMember: (state, action) => {
      const { teamId, memberId } = action.payload;
      const team = state.teams.find((t) => t.id === teamId);
      if (team) {
        team.members = team.members.filter((m) => m.id !== memberId);
      }
    },
    updateTask: (state, action) => {
      const task = state.tasks.find((t) => t.id === action.payload.id);
      if (task) {
        Object.assign(task, action.payload);
      }
    },
    addTask: (state, action) => {
      state.tasks.push(action.payload);
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter((t) => t.id !== action.payload);
    },
    updateProject: (state, action) => {
      const project = state.projects.find((p) => p.id === action.payload.id);
      if (project) {
        Object.assign(project, action.payload);
      }
    },
  },
});

export const {
  addMember,
  removeMember,
  updateTask,
  addTask,
  deleteTask,
  updateProject,
} = teamSlice.actions;

export default teamSlice.reducer;
