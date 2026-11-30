import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../https/axios.js';
import { disconnectSocket } from '../../services/socket.js';
import { applyThemePreference, getInitialTheme, normalizeTheme } from '../../utils/theme.js';

// Hydrate stored session from localStorage on application start
const storedToken = localStorage.getItem('token');
let storedUser = null;
try {
  const rawUser = localStorage.getItem('user');
  if (rawUser) {
    storedUser = JSON.parse(rawUser);
  }
} catch {
  localStorage.removeItem('user');
}

const initialTheme = storedUser?.themePreference
  ? normalizeTheme(storedUser.themePreference)
  : getInitialTheme();

const initialState = {
  user: storedUser,
  token: storedToken || null,
  isAuthenticated: Boolean(storedToken && storedUser),
  authChecking: Boolean(storedToken),
  themePreference: initialTheme,
  loading: false,
  profileLoading: false,
  settingsLoading: false,
  error: null,
};

// Register new account without auto-signing in
export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await api.post('/auth/register', formData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Registration failed');
    }
  }
);

// Authenticate user credentials and store session
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await api.post('/auth/login', credentials);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Invalid email or password');
    }
  }
);

// Clear server cookie, Socket.io connection, and local client session
export const logoutUser = createAsyncThunk('auth/logoutUser', async () => {
  disconnectSocket();
  try {
    await api.post('/auth/logout');
  } catch {
    // Ignore server error and clear client session anyway
  }
  return true;
});

// Verify active JWT session on browser refresh
export const checkAuth = createAsyncThunk(
  'auth/checkAuth',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/auth/me');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Session expired');
    }
  }
);

// Fetch authenticated user's profile from MongoDB
export const fetchProfile = createAsyncThunk(
  'auth/fetchProfile',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/profile');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to load profile');
    }
  }
);

// Update authenticated user's profile fields in MongoDB
export const updateProfile = createAsyncThunk(
  'auth/updateProfile',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await api.patch('/profile', payload);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update profile');
    }
  }
);

// Fetch user settings (chatbot display name & preferences)
export const fetchSettings = createAsyncThunk(
  'auth/fetchSettings',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/settings');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to load settings');
    }
  }
);

// Update chatbot display name in MongoDB
export const updateAssistantName = createAsyncThunk(
  'auth/updateAssistantName',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await api.patch('/settings/assistant-name', payload);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update chatbot name');
    }
  }
);

// Persist Light/Dark theme preference in MongoDB
export const updateThemePreference = createAsyncThunk(
  'auth/updateThemePreference',
  async (themePreference, { rejectWithValue }) => {
    try {
      const response = await api.patch('/preferences/theme', { themePreference });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update theme preference');
    }
  }
);

const syncUserSession = (state, user) => {
  state.user = user;
  localStorage.setItem('user', JSON.stringify(user));
  if (user?.themePreference) {
    state.themePreference = applyThemePreference(user.themePreference);
  }
};

const clearSession = (state) => {
  state.user = null;
  state.token = null;
  state.isAuthenticated = false;
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const { user, token } = action.payload;
      state.token = token;
      state.isAuthenticated = true;
      state.error = null;
      localStorage.setItem('token', token);
      syncUserSession(state, user);
    },
    setLocalTheme: (state, action) => {
      state.themePreference = applyThemePreference(action.payload);
    },
    logout: (state) => {
      clearSession(state);
      state.error = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Register lifecycle (never authenticates automatically)
    builder.addCase(registerUser.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(registerUser.fulfilled, (state) => {
      state.loading = false;
      state.error = null;
    });
    builder.addCase(registerUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    // Login lifecycle
    builder.addCase(loginUser.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(loginUser.fulfilled, (state, action) => {
      state.loading = false;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      state.authChecking = false;
      state.error = null;
      localStorage.setItem('token', action.payload.token);
      syncUserSession(state, action.payload.user);
    });
    builder.addCase(loginUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    // Logout lifecycle
    builder.addCase(logoutUser.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(logoutUser.fulfilled, (state) => {
      clearSession(state);
      state.loading = false;
      state.authChecking = false;
      state.error = null;
    });

    // Session persistence lifecycle
    builder.addCase(checkAuth.pending, (state) => {
      state.authChecking = true;
    });
    builder.addCase(checkAuth.fulfilled, (state, action) => {
      state.isAuthenticated = true;
      state.authChecking = false;
      syncUserSession(state, action.payload.user);
    });
    builder.addCase(checkAuth.rejected, (state) => {
      clearSession(state);
      state.authChecking = false;
    });

    // Profile fetch and update lifecycle
    builder.addCase(fetchProfile.pending, (state) => {
      state.profileLoading = true;
      state.error = null;
    });
    builder.addCase(fetchProfile.fulfilled, (state, action) => {
      state.profileLoading = false;
      syncUserSession(state, action.payload.user);
    });
    builder.addCase(fetchProfile.rejected, (state, action) => {
      state.profileLoading = false;
      state.error = action.payload;
    });

    builder.addCase(updateProfile.pending, (state) => {
      state.profileLoading = true;
      state.error = null;
    });
    builder.addCase(updateProfile.fulfilled, (state, action) => {
      state.profileLoading = false;
      state.error = null;
      syncUserSession(state, action.payload.user);
    });
    builder.addCase(updateProfile.rejected, (state, action) => {
      state.profileLoading = false;
      state.error = action.payload;
    });

    // Settings fetch and assistant name update lifecycle
    builder.addCase(fetchSettings.pending, (state) => {
      state.settingsLoading = true;
      state.error = null;
    });
    builder.addCase(fetchSettings.fulfilled, (state, action) => {
      state.settingsLoading = false;
      syncUserSession(state, action.payload.user);
    });
    builder.addCase(fetchSettings.rejected, (state, action) => {
      state.settingsLoading = false;
      state.error = action.payload;
    });

    builder.addCase(updateAssistantName.pending, (state) => {
      state.settingsLoading = true;
      state.error = null;
    });
    builder.addCase(updateAssistantName.fulfilled, (state, action) => {
      state.settingsLoading = false;
      state.error = null;
      syncUserSession(state, action.payload.user);
    });
    builder.addCase(updateAssistantName.rejected, (state, action) => {
      state.settingsLoading = false;
      state.error = action.payload;
    });

    // Theme preference update lifecycle
    builder.addCase(updateThemePreference.pending, (state, action) => {
      state.themePreference = applyThemePreference(action.meta.arg);
      if (state.user) {
        state.user = { ...state.user, themePreference: state.themePreference };
        localStorage.setItem('user', JSON.stringify(state.user));
      }
    });
    builder.addCase(updateThemePreference.fulfilled, (state, action) => {
      syncUserSession(state, action.payload.user);
    });
  },
});

export const { setCredentials, setLocalTheme, logout, clearError } = authSlice.actions;

export default authSlice.reducer;
