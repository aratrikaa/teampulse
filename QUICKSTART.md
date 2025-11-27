# 🚀 Quick Start Guide - TeamDash

## Installation & Setup (5 minutes)

### Step 1: Install Dependencies
```bash
cd /home/pratibha/react
npm install
```

### Step 2: Start Development Server
```bash
npm start
```

### Step 3: Open in Browser
```
http://localhost:3000
```

## Login

**Email:** `aratrika@example.com`  
**Password:** `password`  
**Role:** Select "Team Lead" or "Team Member"

---

## 🎨 What You'll See

### 1. Login Page
- Beautiful gradient background
- Role selection dropdown
- Demo credentials provided

### 2. Dashboard (Team Lead View)
- **Statistics Cards**: Teams, Tasks, Projects
- **Project Section**: Active projects with progress
- **Team Management**: Two team cards with member lists
- **Task Management**: Grid of task cards

### 3. Dashboard (Team Member View)
- Same features minus team management section
- Focused on personal tasks and projects

## 🎯 Key Features to Try

### 1. Switch Roles
- Click avatar in top-right
- Select "Switch Role"
- See Team Lead ↔ Team Member differences

### 2. Add Team Member
- Click "Add Member" button in team card
- Fill form and submit
- New member appears in table

### 3. Manage Tasks
- Click "Add Task" button
- Fill form with title, description, priority
- Task appears as card
- Click "Edit" or "Delete" to modify

### 4. View Projects
- See project cards with progress bars
- Progress updates in real-time
- Project timeline and status

## 📁 Project Files

All files are located in `/home/pratibha/react/`

**Key Directories:**
```
src/
├── components/    ← Reusable UI components
├── pages/         ← Page components
├── redux/         ← State management
├── App.jsx        ← Main app
└── App.css        ← Global styles
```

## 🔧 Useful Commands

```bash
# Start development server
npm start

# Create production build
npm run build

# Run tests
npm test

# View Redux state in DevTools
# Install Redux DevTools browser extension
```

## 📱 Responsive Design

The dashboard is fully responsive:
- **Desktop**: Full features, side-by-side layouts
- **Tablet**: Adapted grid layouts
- **Mobile**: Stack layouts, touch-friendly buttons

## 🎨 Customize Colors

Edit colors in `src/App.jsx`:
```javascript
const theme = createTheme({
  palette: {
    primary: {
      main: '#667eea',  // Change primary color
    },
    secondary: {
      main: '#764ba2',  // Change secondary color
    },
  },
});
```

## 🔌 Add Backend Integration

Replace mock data with API calls in Redux slices:

```javascript
// In src/redux/slices/teamSlice.js
import { createAsyncThunk } from '@reduxjs/toolkit';

export const fetchTeams = createAsyncThunk(
  'team/fetchTeams',
  async () => {
    const response = await axios.get('http://api.example.com/teams');
    return response.data;
  }
);
```

## ❓ Common Questions

### Q: How do I change the login?
**A:** Edit demo credentials in `src/pages/LoginPage.jsx`

### Q: How do I add new features?
**A:** 
1. Create component in `src/components/`
2. Add Redux actions in appropriate slice
3. Import and use in pages

### Q: How do I deploy?
**A:** 
```bash
npm run build
# Deploy 'build' folder to your hosting service
```

### Q: How do I connect a real API?
**A:** See "Add Backend Integration" section above

## 📚 Documentation

- **README.md**: Full project documentation
- **DEVELOPMENT.md**: Development guide
- **PROJECT_SUMMARY.md**: Feature overview

## 🆘 Troubleshooting

**Port 3000 in use?**
```bash
PORT=3001 npm start
```

**Module not found?**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Styles not loading?**
```bash
npm start
# Clear browser cache (Ctrl+Shift+Delete)
```

## ✨ Pro Tips

1. **Use Redux DevTools**
   - Install Chrome/Firefox extension
   - Monitor state changes in real-time
   - Time-travel debugging

2. **Responsive Testing**
   - Open DevTools (F12)
   - Click device toggle (phone icon)
   - Test on different screen sizes

3. **Code Organization**
   - Keep components small
   - Use Redux for global state
   - Create custom hooks for logic

## 🎉 You're Ready!

Your modern team management dashboard is ready to explore!

**Next Steps:**
1. ✅ Run `npm start`
2. ✅ Login with demo credentials
3. ✅ Try switching roles
4. ✅ Add tasks and team members
5. ✅ Explore the beautiful UI!

---

**Questions?** Check the documentation files or the inline code comments!

Happy coding! 🚀
