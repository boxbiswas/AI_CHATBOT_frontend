import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice.js';
import chatReducer from './slices/chatSlice.js';
import feedbackReducer from './slices/feedbackSlice.js';
import profileReducer from './slices/profileSlice.js';
import settingsReducer from './slices/settingsSlice.js';

// Central Redux store combining feature slices
export const store = configureStore({
  reducer: {
    auth: authReducer,
    profile: profileReducer,
    settings: settingsReducer,
    chat: chatReducer,
    feedback: feedbackReducer,
  },
});

export default store;
