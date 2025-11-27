import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import teamReducer from './slices/teamSlice';
import membersReducer from './slices/membersSlice';
import roleReducer from './slices/roleSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    team: teamReducer,
    members: membersReducer,
    role: roleReducer,
  },
});

export default store;
