# TeamDash Development Guide

## Getting Started

### Setup Instructions

1. **Install Dependencies**
```bash
npm install
```

2. **Start Development Server**
```bash
npm start
```

3. **Access the Application**
Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Architecture

### Redux Structure
The application uses Redux Toolkit for state management with two main slices:

#### Auth Slice
Manages user authentication state and role information.

```javascript
// Actions
dispatch(loginSuccess(user))
dispatch(logout())
dispatch(switchRole('team-lead'))
```

#### Team Slice
Manages teams, members, tasks, and projects data.

```javascript
// Actions
dispatch(addMember({ teamId, member }))
dispatch(updateTask(updatedTask))
dispatch(addTask(newTask))
dispatch(updateProject(updatedProject))
```

### Component Hierarchy

```
App
├── LoginPage (unauthenticated route)
├── Navbar (visible when authenticated)
└── Dashboard
    ├── DashboardStats
    ├── Projects Section
    ├── TeamManagement (conditional - Team Lead only)
    └── TaskManagement
```

## Styling

### Material-UI Theme
The application uses a custom Material-UI theme with:
- Primary color: `#667eea` (purple-blue)
- Secondary color: `#764ba2` (darker purple)
- Beautiful gradient combinations

### Tailwind CSS
Utility-first CSS framework for additional styling and responsive design.

### Custom Animations
Smooth transitions and hover effects throughout the UI for better user experience.

## Data Management

### Mock Data
The application includes pre-populated mock data for teams, members, tasks, and projects. This data is stored in Redux and can be easily replaced with API calls.

### Future API Integration
To connect with a real backend:

1. Replace mock data with API calls
2. Add async thunks in Redux slices
3. Update loading and error states
4. Implement error handling

Example:
```javascript
// In Redux slice
createAsyncThunk('team/fetchTeams', async () => {
  const response = await axios.get('/api/teams');
  return response.data;
})
```

## Role-Based Access Control

### Team Lead Features
- Full team management capabilities
- Add/remove team members
- View all projects and tasks
- Access analytics and reports

### Team Member Features
- View assigned tasks
- See team members
- Track project progress
- Update task status

Implementation:
```javascript
const isTeamLead = user.role === 'team-lead';

if (isTeamLead) {
  // Show Team Lead features
}
```

## Adding New Features

### Adding a New Page
1. Create a new component in `src/pages/`
2. Add route in `App.jsx`
3. Add navigation link in `Navbar.jsx`

### Adding a New Component
1. Create component in `src/components/`
2. Import required MUI components
3. Connect to Redux using `useSelector` and `useDispatch`

### Adding a New Redux Slice
1. Create slice in `src/redux/slices/`
2. Define state and reducers
3. Export actions
4. Add to store configuration

## Performance Optimization

### Memoization
Use `React.memo()` for expensive components that don't need frequent re-renders.

### Code Splitting
Implement lazy loading for routes:
```javascript
const Dashboard = lazy(() => import('../pages/Dashboard'));
```

### Redux Selectors
Create reusable selectors to prevent unnecessary re-renders:
```javascript
const selectTeams = (state) => state.team.teams;
```

## Testing

### Unit Testing
```bash
npm test
```

### Component Testing
Test individual components in isolation.

### Integration Testing
Test Redux flows and component interactions.

## Deployment

### Build Optimization
```bash
npm run build
```

### Environment Variables
Create `.env` file for environment-specific configuration:
```
REACT_APP_API_URL=https://api.example.com
REACT_APP_ENV=production
```

## Troubleshooting

### Common Issues

**Port 3000 already in use**
```bash
# Use a different port
PORT=3001 npm start
```

**Redux DevTools not showing**
Install Redux DevTools browser extension:
- [Chrome Extension](https://chrome.google.com/webstore/detail/redux-devtools)
- [Firefox Add-on](https://addons.mozilla.org/firefox/addon/reduxdevtools/)

**Styling Issues**
- Clear browser cache and rebuild
- Ensure Tailwind CSS is properly configured

## Best Practices

1. **Component Organization**: Keep components small and focused
2. **State Management**: Use Redux for global state only
3. **Code Reusability**: Create custom hooks for common logic
4. **Error Handling**: Implement proper error boundaries
5. **Accessibility**: Use semantic HTML and ARIA attributes
6. **Performance**: Profile and optimize render cycles

## Resources

- [Redux Toolkit Docs](https://redux-toolkit.js.org/)
- [Material-UI Docs](https://mui.com/)
- [React Docs](https://react.dev/)
- [React Router Docs](https://reactrouter.com/)

## Support

For issues and questions, please refer to the main README.md file.
