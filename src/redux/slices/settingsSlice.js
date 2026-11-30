import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../https/axios.js';

const initialState = {
  loading: false,
  themeSaving: false,
  error: null,
};

// GET /settings — fetch user settings (chatbot display name & preferences)
export const fetchSettings = createAsyncThunk(
  'settings/fetchSettings',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/settings');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to load settings');
    }
  }
);

// PATCH /settings/assistant-name — update chatbot display name in MongoDB
export const updateAssistantName = createAsyncThunk(
  'settings/updateAssistantName',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await api.patch('/settings/assistant-name', payload);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update chatbot name');
    }
  }
);

// PATCH /preferences/theme — persist Light/Dark theme preference in MongoDB
export const updateThemePreference = createAsyncThunk(
  'settings/updateThemePreference',
  async (themePreference, { rejectWithValue }) => {
    try {
      const response = await api.patch('/preferences/theme', { themePreference });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update theme preference');
    }
  }
);

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    clearSettingsError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchSettings.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchSettings.fulfilled, (state) => {
      state.loading = false;
      state.error = null;
    });
    builder.addCase(fetchSettings.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    builder.addCase(updateAssistantName.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(updateAssistantName.fulfilled, (state) => {
      state.loading = false;
      state.error = null;
    });
    builder.addCase(updateAssistantName.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    builder.addCase(updateThemePreference.pending, (state) => {
      state.themeSaving = true;
    });
    builder.addCase(updateThemePreference.fulfilled, (state) => {
      state.themeSaving = false;
    });
    builder.addCase(updateThemePreference.rejected, (state) => {
      state.themeSaving = false;
    });
  },
});

export const { clearSettingsError } = settingsSlice.actions;

export default settingsSlice.reducer;
