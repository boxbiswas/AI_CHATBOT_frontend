import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../https/axios.js';
import { logoutUser } from './authSlice.js';
import { fetchConversationMessages } from './chatSlice.js';

const initialState = {
  byMessageId: {},
  savingByMessageId: {},
  error: null,
};

// GET /feedback/:messageId — fetch saved feedback for a single AI message
export const fetchMessageFeedback = createAsyncThunk(
  'feedback/fetchMessageFeedback',
  async (messageId, { rejectWithValue }) => {
    try {
      const response = await api.get(`/feedback/${messageId}`);
      return { messageId, feedback: response.data.feedback };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to load feedback');
    }
  }
);

// POST / PATCH /feedback/:messageId — create or update rating and optional comment
export const submitMessageFeedback = createAsyncThunk(
  'feedback/submitMessageFeedback',
  async ({ messageId, rating, comment }, { getState, rejectWithValue }) => {
    const existing = getState().feedback.byMessageId[messageId];
    const payload = {};
    if (rating !== undefined) payload.rating = rating;
    if (comment !== undefined) payload.comment = comment;

    try {
      const response = existing
        ? await api.patch(`/feedback/${messageId}`, payload)
        : await api.post(`/feedback/${messageId}`, payload);
      return { messageId, feedback: response.data.feedback };
    } catch (error) {
      if (!existing && error.response?.status === 409) {
        try {
          const retryResponse = await api.patch(`/feedback/${messageId}`, payload);
          return { messageId, feedback: retryResponse.data.feedback };
        } catch (retryError) {
          return rejectWithValue(
            retryError.response?.data?.message || 'Failed to update feedback'
          );
        }
      }
      return rejectWithValue(error.response?.data?.message || 'Failed to save feedback');
    }
  }
);

const storeFeedbackEntry = (state, messageId, feedback) => {
  if (!feedback) return;
  state.byMessageId[messageId] = {
    _id: feedback._id,
    rating: feedback.rating,
    comment: feedback.comment || '',
  };
};

const feedbackSlice = createSlice({
  name: 'feedback',
  initialState,
  reducers: {
    clearFeedbackError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchMessageFeedback.fulfilled, (state, action) => {
      storeFeedbackEntry(state, action.payload.messageId, action.payload.feedback);
    });

    builder.addCase(submitMessageFeedback.pending, (state, action) => {
      const { messageId } = action.meta.arg;
      state.savingByMessageId[messageId] = true;
      state.error = null;
    });
    builder.addCase(submitMessageFeedback.fulfilled, (state, action) => {
      const { messageId, feedback } = action.payload;
      state.savingByMessageId[messageId] = false;
      storeFeedbackEntry(state, messageId, feedback);
    });
    builder.addCase(submitMessageFeedback.rejected, (state, action) => {
      const { messageId } = action.meta.arg;
      state.savingByMessageId[messageId] = false;
      state.error = action.payload;
    });

    // Hydrate saved ratings whenever a conversation's messages load from MongoDB
    builder.addCase(fetchConversationMessages.fulfilled, (state, action) => {
      for (const msg of action.payload.messages || []) {
        if (msg.feedback) {
          storeFeedbackEntry(state, msg._id, msg.feedback);
        }
      }
    });

    builder.addCase(logoutUser.fulfilled, () => initialState);
  },
});

export const { clearFeedbackError } = feedbackSlice.actions;

export default feedbackSlice.reducer;
