import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../https/axios.js';
import { disconnectSocket } from '../../services/socket.js';
import {
  THEME_MANUAL_KEY,
  applyThemePreference,
  getInitialTheme,
  normalizeTheme,
} from '../../utils/theme.js';
import { fetchProfile, updateProfile } from './profileSlice.js';
import {
  fetchSettings,
  updateAssistantName,
  updateThemePreference,
} from './settingsSlice.js';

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
  error: null,
};

// POST /auth/register — create account without auto-signing in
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

// POST /auth/login — authenticate credentials and sync any pre-login manual theme choice
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials, { getState, rejectWithValue }) => {
    try {
      const response = await api.post('/auth/login', credentials);
      const data = response.data;

      if (localStorage.getItem(THEME_MANUAL_KEY) === '1') {
        const chosenTheme = getState().auth.themePreference;
        localStorage.removeItem(THEME_MANUAL_KEY);
        if (chosenTheme && data.user?.themePreference !== chosenTheme) {
          try {
            const prefRes = await api.patch(
              '/preferences/theme',
              { themePreference: chosenTheme },
              { headers: { Authorization: `Bearer ${data.token}` } }
            );
            if (prefRes.data?.user) {
              data.user = prefRes.data.user;
            }
          } catch {
            data.user = { ...data.user, themePreference: chosenTheme };
          }
        }
      }

      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Invalid email or password');
    }
  }
);

// POST /auth/logout — clear server cookie, socket, and local session
export const logoutUser = createAsyncThunk('auth/logoutUser', async () => {
  disconnectSocket();
  try {
    await api.post('/auth/logout');
  } catch {
    // Ignore server error and clear client session anyway
  }
  return true;
});

// GET /auth/me — verify active JWT session on browser refresh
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

const syncUserSession = (state, user) => {
  if (!user) return;
  state.user = user;
  localStorage.setItem('user', JSON.stringify(user));
  if (user.themePreference) {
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
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(THEME_MANUAL_KEY, '1');
      }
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

    builder.addCase(logoutUser.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(logoutUser.fulfilled, (state) => {
      clearSession(state);
      state.loading = false;
      state.authChecking = false;
      state.error = null;
    });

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

    // Keep cached user & theme synced when profileSlice or settingsSlice updates MongoDB
    builder.addCase(fetchProfile.fulfilled, (state, action) => {
      syncUserSession(state, action.payload.user);
    });
    builder.addCase(updateProfile.fulfilled, (state, action) => {
      syncUserSession(state, action.payload.user);
    });
    builder.addCase(fetchSettings.fulfilled, (state, action) => {
      syncUserSession(state, action.payload.user);
    });
    builder.addCase(updateAssistantName.fulfilled, (state, action) => {
      syncUserSession(state, action.payload.user);
    });
    builder.addCase(updateThemePreference.pending, (state, action) => {
      state.themePreference = applyThemePreference(action.meta.arg);
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem(THEME_MANUAL_KEY);
      }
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
