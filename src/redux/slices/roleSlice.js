import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentRole: 'member', // 'lead' or 'member'
  currentUser: 'John Doe',
  currentUserId: null,
};

const roleSlice = createSlice({
  name: 'role',
  initialState,
  reducers: {
    setRole(state, action) {
      state.currentRole = action.payload;
    },
    setCurrentUser(state, action) {
      const { name, id } = action.payload;
      state.currentUser = name;
      state.currentUserId = id;
    },
  },
});

export const { setRole, setCurrentUser } = roleSlice.actions;
export default roleSlice.reducer;
