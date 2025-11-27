# Team Pulse Dashboard

A productivity monitoring dashboard with role-based views using React, Redux Toolkit, and modern CSS.

## Overview

Team Pulse Dashboard is a comprehensive team management and productivity monitoring system that features:

- **Role-Based Views**: Switch between Team Lead and Team Member perspectives
- **Status Monitoring**: Real-time team member status tracking (Working, Break, Meeting, Offline)
- **Task Management**: Assign tasks, track progress, and monitor completion
- **Interactive Dashboard**: Responsive design with intuitive user interface
- **Redux Toolkit**: Centralized state management for members, roles, and tasks
- **No Backend Required**: Uses simulated data (randomuser.me for initial member data)

## Tech Stack

- **Frontend Framework**: React 18
- **State Management**: Redux Toolkit
- **Styling**: Pure CSS (no Tailwind/Bootstrap)
- **HTTP Client**: Native Fetch API
- **Build Tool**: Create React App
- **Optional**: Recharts (for future chart features)

## Features

### Role Switching
- Toggle button in the header to switch between "Team Lead" and "Team Member" roles
- Redux state tracks `currentRole` and `currentUser`
- Smooth transition between views

### Team Lead View
- **Team Member Status Monitor**
  - Display all team members with avatar, name, email, and current status
  - Status badges with color indicators and emoji icons
  - Summary count of members in each status (e.g., "2 Working · 1 Meeting · 1 Break")

- **Assign Tasks**
  - Form with member dropdown, task title, and due date
  - On submit, tasks are assigned to selected member and stored in Redux
  
- **Filtering & Sorting**
  - Filter members by status (All, Working, Break, Meeting, Offline)
  - Sort by number of active tasks or alphabetically by name
  
- **All Assigned Tasks**
  - View all tasks with member names
  - Progress bars showing task completion percentage

### Team Member View
- **Update Status**
  - Four status buttons: Working (💼), Break (☕), Meeting (🤝), Offline (🌙)
  - Update status globally (only one active at a time)
  - Status changes are reflected in the Team Lead view

- **My Tasks List**
  - Display assigned tasks with title, due date, and progress bar
  - Progress controls to adjust +/- 10%
  - Auto-mark as completed when progress = 100%
  - Separate sections for active and completed tasks
  
- **Tasks Summary**
  - Total tasks count
  - Active tasks count
  - Completed tasks count
  - Completion rate percentage

## Project Structure

```
/src
  /components
    Header.jsx              # Top navigation with role toggle
    Header.css
    
    TeamLeadView.jsx        # Lead dashboard view
    TeamLeadView.css
    
    TeamMemberView.jsx      # Member dashboard view
    TeamMemberView.css
    
    MemberCard.jsx          # Individual member card component
    MemberCard.css
    
    TaskForm.jsx            # Form to assign new tasks
    TaskForm.css
    
    TaskList.jsx            # List of tasks with progress tracking
    TaskList.css
    
    StatusSelector.jsx      # Status update buttons for members
    StatusSelector.css
    
  /redux
    /slices
      membersSlice.js       # Members and tasks state management
      roleSlice.js          # Role and user state management
      authSlice.js          # Existing auth slice (unchanged)
      teamSlice.js          # Existing team slice (unchanged)
    store.js                # Redux store configuration
    
  /pages
    Dashboard.jsx           # Main dashboard page
    Dashboard.css
    LoginPage.jsx           # Existing login page (unchanged)
    
  /utils
    teamService.js          # Utility functions for team data
    
  App.jsx
  index.js
```

## Redux State Shape

```javascript
{
  role: {
    currentRole: 'lead' | 'member',
    currentUser: 'John Doe',
    currentUserId: 'user-id-123'
  },
  members: {
    members: [
      {
        id: 'uuid',
        name: 'John Doe',
        email: 'john@example.com',
        avatar: 'https://...',
        status: 'Working' | 'Break' | 'Meeting' | 'Offline',
        lastStatusChange: '2025-11-27T10:00:00Z',
        role: 'lead' | 'member'
      },
      // ... more members
    ],
    tasks: [
      {
        id: 'nanoid',
        memberId: 'member-id',
        title: 'Build dashboard',
        dueDate: '2025-12-01',
        progress: 45,
        completed: false,
        createdAt: '2025-11-27T10:00:00Z'
      },
      // ... more tasks
    ]
  }
}
```

## Redux Slices

### roleSlice.js
- **State**: `currentRole`, `currentUser`, `currentUserId`
- **Actions**:
  - `setRole(role)`: Change between 'lead' and 'member'
  - `setCurrentUser({name, id})`: Set the current user

### membersSlice.js
- **State**: `members` array, `tasks` array
- **Actions**:
  - `setMembers(members)`: Initialize team members
  - `updateMemberStatus({memberId, status})`: Update member's status
  - `assignTask({memberId, title, dueDate})`: Assign new task
  - `updateTaskProgress({taskId, delta})`: Adjust task progress
  - `removeTask(taskId)`: Delete a task

## Setup Instructions

### Prerequisites
- Node.js 14+ and npm
- Git (optional)

### Installation

1. **Clone or navigate to the project**:
   ```bash
   cd "C:\Users\aratr\OneDrive\Desktop\react"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

4. **Open in browser**:
   - Navigate to `http://localhost:3000`
   - The app will automatically load with simulated team member data

### Build for Production

```bash
npm run build
```

The build output will be in the `build/` directory.

## How to Use

### As a Team Lead

1. **Switch to Lead Role**
   - Click "Switch to Member" button in the top-right to toggle to Lead mode
   - Button will show "Switch to Member"

2. **Monitor Team Status**
   - View all team members in the grid with their current status
   - Check the status summary line (e.g., "2 Working · 1 Meeting")

3. **Assign Tasks**
   - Fill in the "Assign New Task" form:
     - Select a team member
     - Enter task title
     - Set due date
   - Click "📌 Assign Task" button

4. **Filter & Sort**
   - Use the "Filter by Status" dropdown to view specific status groups
   - Use the "Sort by" dropdown to organize by active tasks or name

5. **Track Progress**
   - View all assigned tasks in the "📋 All Assigned Tasks" section
   - See progress bars for each task

### As a Team Member

1. **Switch to Member Role**
   - Click "Switch to Lead" button to toggle to Member mode
   - Button will show "Switch to Lead"

2. **Update Your Status**
   - Click one of four status buttons: 💼 Working, ☕ Break, 🤝 Meeting, 🌙 Offline
   - Your status updates immediately (shown in Team Lead view)

3. **View Your Tasks**
   - See all assigned tasks in the "🚀 Active Tasks" section
   - View task title, due date, and progress bar

4. **Manage Progress**
   - Click "+" button to increase task progress by 10%
   - Click "−" button to decrease task progress by 10%
   - When progress reaches 100%, task automatically marks as completed

5. **View Completion**
   - Check the "✅ Completed Tasks" section for finished tasks
   - Review your completion rate in the summary cards

## Data Initialization

The dashboard initializes with simulated team member data:

- **Source**: randomuser.me API (with fallback mock data)
- **Initial Members**: 6 team members
- **First Member**: Designated as the Team Lead
- **Statuses**: Randomly assigned (Working, Break, Meeting, Offline)

When the app loads, it fetches real user data from randomuser.me. If the API is unavailable, it uses mock data instead.

## Color Scheme & Design

- **Primary Color**: #667eea (Purple-blue)
- **Accent Color**: #764ba2 (Purple)
- **Success Green**: #10b981
- **Warning Yellow**: #f59e0b
- **Error Red**: #ef4444
- **Neutral Gray**: #6b7280, #9ca3af

### Status Colors
- **Working**: 🟢 Green (#10b981)
- **Break**: 🟡 Yellow (#f59e0b)
- **Meeting**: 🔵 Blue (#3b82f6)
- **Offline**: ⚫ Gray (#6b7280)

## Responsive Design

The dashboard is fully responsive:
- **Desktop**: Full-width layout with multi-column grids
- **Tablet**: Adapted grid layouts
- **Mobile**: Single-column stacked layouts with optimized spacing

## Browser Compatibility

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Android)

## Optional Features (Bonus)

### Not Yet Implemented

1. **Auto-reset status after 10 min inactivity**
   - Track `lastStatusChange` timestamp
   - Implement timer to reset to 'Offline'

2. **Dashboard pie chart showing status distribution**
   - Install Recharts: `npm install recharts`
   - Create pie chart in TeamLeadView showing status breakdown

3. **Dark mode toggle**
   - Add theme toggle in Header
   - Use CSS custom properties for theme switching
   - Store preference in localStorage

## Future Enhancements

- Task filtering and search
- Task priority levels
- Task categories/tags
- Team lead notifications
- Activity logs
- Export team reports
- Calendar view for task deadlines
- Real backend API integration

## Troubleshooting

### App Won't Start
```bash
# Clear cache and reinstall
rm -r node_modules package-lock.json
npm install
npm start
```

### Redux Data Not Updating
- Check browser DevTools Redux extension
- Verify actions are being dispatched
- Ensure reducers are handling actions correctly

### Styles Not Loading
- Clear browser cache (Ctrl+Shift+Del)
- Check CSS file paths
- Verify CSS imports in components

## Performance Tips

- The app uses React.memo and useCallback where appropriate
- Redux state is optimized to minimize re-renders
- CSS is modular and scoped to components

## Security Notes

- No sensitive data is stored (demo only)
- Uses public randomuser.me API
- All data stored in local Redux state (no persistence)
- No authentication backend (demo login only)

## License

This project is created for educational and demonstration purposes.

## Support

For issues or questions:
1. Check the Redux state in browser DevTools
2. Review component props and state
3. Check browser console for errors
4. Verify all Redux slices are properly imported

---

**Last Updated**: November 27, 2025
**Version**: 1.0.0
