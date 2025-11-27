// Fetch random users from randomuser.me and format them for the dashboard
export const fetchSimulatedTeamMembers = async () => {
  try {
    const response = await fetch('https://randomuser.me/api/?results=6');
    const data = await response.json();
    
    const statuses = ['Working', 'Break', 'Meeting', 'Offline'];
    
    return data.results.map((user, index) => ({
      id: user.login.uuid,
      name: `${user.name.first} ${user.name.last}`,
      email: user.email,
      avatar: user.picture.large,
      status: statuses[index % statuses.length],
      lastStatusChange: new Date().toISOString(),
      role: index === 0 ? 'lead' : 'member', // First member is the lead
    }));
  } catch (error) {
    console.error('Failed to fetch team members:', error);
    // Fallback mock data
    return getMockTeamMembers();
  }
};

// Fallback mock data
const getMockTeamMembers = () => [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    status: 'Working',
    lastStatusChange: new Date().toISOString(),
    role: 'lead',
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jane',
    status: 'Working',
    lastStatusChange: new Date().toISOString(),
    role: 'member',
  },
  {
    id: '3',
    name: 'Bob Johnson',
    email: 'bob@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob',
    status: 'Break',
    lastStatusChange: new Date().toISOString(),
    role: 'member',
  },
  {
    id: '4',
    name: 'Alice Williams',
    email: 'alice@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice',
    status: 'Meeting',
    lastStatusChange: new Date().toISOString(),
    role: 'member',
  },
  {
    id: '5',
    name: 'Charlie Brown',
    email: 'charlie@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Charlie',
    status: 'Working',
    lastStatusChange: new Date().toISOString(),
    role: 'member',
  },
  {
    id: '6',
    name: 'Diana Prince',
    email: 'diana@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Diana',
    status: 'Offline',
    lastStatusChange: new Date().toISOString(),
    role: 'member',
  },
];
