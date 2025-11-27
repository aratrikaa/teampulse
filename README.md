# TeamDash

A simple React app for managing teams with different user roles.

## Features

- Login with role selection (Team Lead / Team Member)
- View team members and tasks
- Create, edit, delete tasks
- Add/remove team members (Team Lead only)
- Dashboard with stats
- Material-UI components

## Tech Stack

- React 18
- Redux Toolkit
- React Router 6
- Material-UI (MUI)
- Tailwind CSS

## Setup

### 1. Install Dependencies
```bash
cd /home/pratibha/react
npm install
```

### 2. Start Dev Server
```bash
npm start
```

### 3. Login
Open http://localhost:3000 and use:
- Email: `aratrika@example.com`
- Password: `password`
- Select role: Team Lead or Team Member

3. **Start the development server:**
```bash
npm start
```

4. **Open your browser:**
Navigate to `http://localhost:3000`

### Demo Credentials

**Email:** aratrika@example.com  
**Password:** password  
**Role:** Team Lead / Team Member (selectable)

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx              # Navigation bar with user menu
│   ├── DashboardStats.jsx      # Statistics cards
│   ├── TeamManagement.jsx      # Team member management
│   └── TaskManagement.jsx      # Task CRUD operations
├── pages/
│   ├── LoginPage.jsx           # Authentication page
│   └── Dashboard.jsx           # Main dashboard page
├── redux/
│   ├── slices/
│   │   ├── authSlice.js        # Authentication state
│   │   └── teamSlice.js        # Team/Task state
│   └── store.js                # Redux store configuration
├── App.jsx                     # Main app component
├── App.css                     # Global styles
└── index.js                    # Entry point
```

## 🎨 Design Highlights

### Color Scheme
- **Primary Gradient**: `#667eea` to `#764ba2`
- **Secondary Gradient**: `#f093fb` to `#f5576c`
- **Accent Gradient**: `#4facfe` to `#00f2fe`

### UI Components
- Material-UI (MUI) for professional components
- Tailwind CSS for utility-first styling
- Custom gradient backgrounds
- Smooth hover animations
- Responsive design for all screen sizes

### Typography
- Roboto font family
- Clear hierarchy with different font weights
- Readable color contrasts

## 🔑 Key Functionalities

### For Team Leads
1. **Team Management**: Add/remove team members
2. **Task Oversight**: View and manage all tasks
3. **Project Tracking**: Monitor project progress
4. **Team Analytics**: View team statistics and completion rates

### For Team Members
1. **Task Viewing**: See assigned tasks
2. **Project Progress**: Track project milestones
3. **Team Collaboration**: View team members and their status
4. **Profile Management**: Switch roles or logout

## 📊 Redux State Management

### Auth State
```javascript
{
  user: {
    id, name, email, role, avatar
  },
  isAuthenticated: boolean,
  loading: boolean,
  error: string
}
```

### Team State
```javascript
{
  teams: [{ id, name, members, createdAt }],
  tasks: [{ id, title, description, assignedTo, status, priority, dueDate }],
  projects: [{ id, name, description, status, progress, teamId }]
}
```

## 🎯 Redux Actions

### Auth Slice
- `loginStart()` - Start login process
- `loginSuccess(user)` - Successful login
- `loginFailure(error)` - Login failed
- `logout()` - User logout
- `switchRole(role)` - Switch between roles

### Team Slice
- `addMember({ teamId, member })` - Add team member
- `removeMember({ teamId, memberId })` - Remove team member
- `addTask(task)` - Create new task
- `updateTask(task)` - Update existing task
- `deleteTask(taskId)` - Delete task
- `updateProject(project)` - Update project

## 🔐 Security Features

- Protected routes for authenticated users
- Role-based access control
- Secure state management with Redux
- Session handling

## 📱 Responsive Design

- Mobile-first approach
- Responsive grid layouts
- Adaptive navigation
- Touch-friendly buttons and controls

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📦 Dependencies

### Core
- **react**: 18.2.0
- **react-dom**: 18.2.0
- **react-router-dom**: 6.8.0

### State Management
- **@reduxjs/toolkit**: 1.9.5
- **react-redux**: 8.1.1

### UI Framework
- **@mui/material**: 5.13.0
- **@mui/icons-material**: 5.13.0
- **@emotion/react**: 11.11.0
- **@emotion/styled**: 11.11.0

### Styling
- **tailwindcss**: 3.3.0

### Utilities
- **axios**: 1.4.0
- **date-fns**: 2.30.0
- **recharts**: 2.7.0

## 🚀 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 📝 Available Scripts

- `npm start` - Start development server
- `npm test` - Run tests
- `npm run build` - Create production build
- `npm run eject` - Eject from Create React App (irreversible)

## 🎓 Learning Resources

- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [Material-UI Documentation](https://mui.com/)
- [React Router Documentation](https://reactrouter.com/)
- [React Documentation](https://react.dev/)

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Create a feature branch
2. Make your changes
3. Test your changes
4. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## 🎉 Features Coming Soon

- 📧 Email notifications
- 📞 Team communication system
- 📅 Advanced calendar integration
- 📊 Enhanced analytics and reporting
- 🔔 Real-time notifications
- 🌙 Dark mode theme
- 🌍 Internationalization (i18n)

## 📞 Support

For issues and questions, please create an issue in the repository.

---

**Built with ❤️ using React, Redux Toolkit, and Material-UI**
