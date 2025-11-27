# Team Pulse Dashboard - Quick Start Guide

## 🚀 Getting Started in 2 Minutes

### Step 1: Start the App
```bash
cd "C:\Users\aratr\OneDrive\Desktop\react"
npm start
```

The app opens at `http://localhost:3000` automatically.

### Step 2: Explore the Dashboard

#### First Look (Default: Team Member View)
- See your profile with avatar and name
- Click status buttons to update: 💼 Working, ☕ Break, 🤝 Meeting, 🌙 Offline
- View any assigned tasks (initially empty)

#### Switch to Team Lead View
1. Click **"Switch to Lead"** button in top-right corner
2. You'll now see:
   - All team members in a grid
   - Summary of team status: "2 Working · 1 Meeting · 1 Break"
   - Filter and sort options
   - Task assignment form

### Step 3: Assign Your First Task

**As Team Lead:**
1. Scroll down to "Assign New Task" form
2. Select a team member from dropdown
3. Enter task title (e.g., "Fix login bug")
4. Pick a due date
5. Click "📌 Assign Task"
6. See the task appear in "📋 All Assigned Tasks" section

### Step 4: Complete a Task

**Switch back to Team Member view:**
1. Click "Switch to Lead" button
2. Go to "🚀 Active Tasks" section
3. Click **"+"** button on any task to increase progress by 10%
4. Keep clicking until progress reaches 100%
5. Task automatically moves to "✅ Completed Tasks" section

### Step 5: Filter & Sort (Lead Only)

**Filter by Status:**
- Use "Filter by Status" dropdown
- See only members with selected status

**Sort Tasks:**
- Use "Sort by" dropdown
- View members with most active tasks first or alphabetically

---

## 📋 Key Components

| Component | Purpose |
|-----------|---------|
| **Header** | Role toggle, user info, navigation |
| **TeamLeadView** | Manage team, assign tasks, monitor status |
| **TeamMemberView** | Update status, track personal tasks |
| **MemberCard** | Display individual member info and task count |
| **TaskForm** | Form to assign new tasks |
| **TaskList** | List tasks with progress tracking |
| **StatusSelector** | Buttons to change status |

---

## 🎯 Redux State Overview

```javascript
// Role State
role = {
  currentRole: 'lead' or 'member',
  currentUser: 'John Doe',
  currentUserId: 'uuid-123'
}

// Members State
members = {
  members: [ { id, name, email, avatar, status, ... }, ... ],
  tasks: [ { id, memberId, title, dueDate, progress, completed, ... }, ... ]
}
```

---

## 💡 Tips & Tricks

1. **Multiple Users**: Switch between different team members in Lead view
2. **Real Avatars**: Initial team members use randomuser.me data
3. **Progress Tracking**: Adjust task progress by ±10% each click
4. **Auto-Complete**: Tasks auto-mark as done at 100% progress
5. **Status Sync**: Member status updates instantly across both views

---

## 🔧 Available Scripts

```bash
npm start          # Start development server (port 3000)
npm build          # Create production build
npm test           # Run tests
npm eject          # Eject from Create React App (irreversible!)
```

---

## 📁 File Structure Summary

```
src/
├── components/
│   ├── Header.jsx                 # Navigation & role toggle
│   ├── TeamLeadView.jsx           # Lead dashboard
│   ├── TeamMemberView.jsx         # Member dashboard
│   ├── MemberCard.jsx             # Member info card
│   ├── TaskForm.jsx               # Task assignment form
│   ├── TaskList.jsx               # Task list with progress
│   └── StatusSelector.jsx         # Status update buttons
├── redux/
│   ├── slices/
│   │   ├── membersSlice.js       # Members & tasks state
│   │   ├── roleSlice.js          # Role & user state
│   │   ├── authSlice.js          # Auth (existing)
│   │   └── teamSlice.js          # Team (existing)
│   └── store.js                   # Redux store config
├── pages/
│   └── Dashboard.jsx              # Main page
└── utils/
    └── teamService.js             # Data fetching & utilities
```

---

## ✨ Features at a Glance

### Team Lead Features
- ✅ View all team members with status
- ✅ Assign tasks to members
- ✅ Filter members by status
- ✅ Sort by active tasks or name
- ✅ Track all task progress
- ✅ See status summary

### Team Member Features
- ✅ Update personal status (4 options)
- ✅ View assigned tasks
- ✅ Track task progress (+/- 10%)
- ✅ Auto-complete at 100%
- ✅ View completion stats
- ✅ Separate active/completed tasks

---

## 🎨 UI/UX Highlights

- **Clean Design**: Modern gradient header, card-based layout
- **Responsive**: Works perfectly on mobile, tablet, desktop
- **Accessibility**: Semantic HTML, keyboard navigable
- **Visual Feedback**: Hover effects, active states, animations
- **Color Coded**: Status colors (green=working, yellow=break, etc.)
- **Emoji Icons**: Fun, intuitive status indicators

---

## 🔄 Data Flow

```
User interacts with UI
    ↓
Dispatch Redux action
    ↓
Reducer updates state
    ↓
Component re-renders with new data
    ↓
UI reflects changes instantly
```

---

## 📞 Need Help?

1. **Check Redux DevTools** (Chrome extension recommended)
2. **Open Browser Console** for error messages
3. **Check Component Props** in React DevTools
4. **Review TEAM_PULSE_README.md** for detailed documentation

---

## 🚀 Next Steps

After exploring the demo:

1. Try switching roles multiple times
2. Assign tasks to different members
3. Update task progress for multiple tasks
4. Test filtering and sorting
5. Switch between Team Lead and Member views frequently

**Enjoy your Team Pulse Dashboard! 🎉**
