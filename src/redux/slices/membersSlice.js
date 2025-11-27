import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  members: [],
  tasks: [],
};

const membersSlice = createSlice({
  name: 'members',
  initialState,
  reducers: {
    setMembers(state, action) {
      state.members = action.payload;
    },
    updateMemberStatus(state, action) {
      const { memberId, status } = action.payload;
      const member = state.members.find(m => m.id === memberId);
      if (member) {
        member.status = status;
        member.lastStatusChange = new Date().toISOString();
      }
    },
    assignTask(state, action) {
      const { memberId, title, dueDate } = action.payload;
      const newTask = {
        id: nanoid(),
        memberId,
        title,
        dueDate,
        progress: 0,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      state.tasks.push(newTask);
    },
    updateTaskProgress(state, action) {
      const { taskId, delta } = action.payload;
      const task = state.tasks.find(t => t.id === taskId);
      if (task) {
        task.progress = Math.max(0, Math.min(100, task.progress + delta));
        if (task.progress === 100) {
          task.completed = true;
          task.completedAt = new Date().toISOString();
        } else {
          task.completed = false;
        }
      }
    },
    removeTask(state, action) {
      state.tasks = state.tasks.filter(t => t.id !== action.payload);
    },
  },
});

export const { setMembers, updateMemberStatus, assignTask, updateTaskProgress, removeTask } = membersSlice.actions;
export default membersSlice.reducer;
