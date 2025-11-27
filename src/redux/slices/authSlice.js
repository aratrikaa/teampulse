import { createSlice } from '@reduxjs/toolkit';

// TODO: Connect to real API for authentication
const initialState = {
  user: {
    id: '1',
    name: 'Aratrika',
    email: 'aratrika@example.com',
    role: 'team-lead', // 'team-lead' or 'team-member'
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=aratrika',
  },
  isAuthenticated: false,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.isAuthenticated = true;
      state.user = action.payload;
      state.loading = false;
      state.error = null;
    },
    loginFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
      state.isAuthenticated = false;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = initialState.user;
      state.error = null;
    },
    switchRole: (state, action) => {
      state.user.role = action.payload;
    },
  },
});

export const { loginStart, loginSuccess, loginFailure, logout, switchRole } = authSlice.actions;
export default authSlice.reducer;
