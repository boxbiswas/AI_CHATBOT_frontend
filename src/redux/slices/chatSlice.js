import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../https/axios.js';
import {
  CHAT_STYLES,
  MODEL_CATEGORIES,
  RESTRICTED_MODELS,
} from '../../utils/chatConstants.js';
import { logoutUser } from './authSlice.js';

const ACTIVE_CONV_STORAGE_KEY = 'activeConversationId';

const readStoredActiveConversationId = () => {
  try {
    return localStorage.getItem(ACTIVE_CONV_STORAGE_KEY) || null;
  } catch {
    return null;
  }
};

const writeStoredActiveConversationId = (id) => {
  try {
    if (id) {
      localStorage.setItem(ACTIVE_CONV_STORAGE_KEY, id);
    } else {
      localStorage.removeItem(ACTIVE_CONV_STORAGE_KEY);
    }
  } catch {
    // Ignore storage quota/availability errors
  }
};

const initialState = {
  activeConversationId: readStoredActiveConversationId(),
  selectedModel: MODEL_CATEGORIES.GENERAL,
  selectedChatStyle: CHAT_STYLES.CASUAL,
  lastGeneralStyle: CHAT_STYLES.CASUAL,
  conversations: [],
  messages: [],
  feedbackByMessageId: {},
  feedbackSavingByMessageId: {},
  sidebarOpen: false,
  historyLoading: false,
  historyError: null,
  messagesLoading: false,
  loading: false,
  socketStatus: 'disconnected',
  error: null,
};

// Fetch user's saved conversations from MongoDB
export const fetchConversations = createAsyncThunk(
  'chat/fetchConversations',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/conversations');
      return response.data.conversations || [];
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to load conversations');
    }
  }
);

// Fetch messages and feedback for an owned conversation from MongoDB
export const fetchConversationMessages = createAsyncThunk(
  'chat/fetchConversationMessages',
  async (conversationId, { rejectWithValue }) => {
    try {
      const response = await api.get(`/conversations/${conversationId}/messages`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to load messages');
    }
  }
);

// Update modelCategory or chatStyle of an existing conversation in MongoDB
export const updateConversationSettings = createAsyncThunk(
  'chat/updateConversationSettings',
  async ({ conversationId, modelCategory, chatStyle }, { rejectWithValue }) => {
    try {
      const response = await api.patch(`/conversations/${conversationId}`, {
        modelCategory,
        chatStyle,
      });
      return response.data.conversation;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to update conversation settings'
      );
    }
  }
);

// Delete a conversation and its messages from MongoDB
export const deleteConversation = createAsyncThunk(
  'chat/deleteConversation',
  async (conversationId, { rejectWithValue }) => {
    try {
      await api.delete(`/conversations/${conversationId}`);
      return conversationId;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete conversation');
    }
  }
);

// Create or update AI response rating and optional written feedback in MongoDB
export const submitMessageFeedback = createAsyncThunk(
  'chat/submitMessageFeedback',
  async ({ messageId, rating, comment }, { getState, rejectWithValue }) => {
    const existing = getState().chat.feedbackByMessageId[messageId];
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

const upsertConversation = (list, conversation) => {
  if (!conversation?._id) return list;
  const filtered = list.filter((item) => item._id !== conversation._id);
  return [conversation, ...filtered];
};

const applyConversationMode = (state, conversation) => {
  state.selectedModel = conversation.modelCategory;
  state.selectedChatStyle = RESTRICTED_MODELS.has(conversation.modelCategory)
    ? CHAT_STYLES.INFORMATIVE
    : conversation.chatStyle;
  if (!RESTRICTED_MODELS.has(conversation.modelCategory)) {
    state.lastGeneralStyle = state.selectedChatStyle;
  }
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    setSelectedModel: (state, action) => {
      const nextModel = action.payload;
      state.selectedModel = nextModel;

      if (RESTRICTED_MODELS.has(nextModel)) {
        state.selectedChatStyle = CHAT_STYLES.INFORMATIVE;
      } else {
        state.selectedChatStyle = state.lastGeneralStyle || CHAT_STYLES.CASUAL;
      }
    },
    setSelectedChatStyle: (state, action) => {
      if (RESTRICTED_MODELS.has(state.selectedModel)) {
        state.selectedChatStyle = CHAT_STYLES.INFORMATIVE;
        return;
      }
      state.selectedChatStyle = action.payload;
      state.lastGeneralStyle = action.payload;
    },
    setActiveConversation: (state, action) => {
      const conversation = action.payload;
      if (!conversation) {
        state.activeConversationId = null;
        writeStoredActiveConversationId(null);
        state.messages = [];
        return;
      }

      state.activeConversationId = conversation._id;
      writeStoredActiveConversationId(conversation._id);
      applyConversationMode(state, conversation);
      state.error = null;
      state.sidebarOpen = false;
    },
    startNewChat: (state) => {
      state.activeConversationId = null;
      writeStoredActiveConversationId(null);
      state.messages = [];
      state.loading = false;
      state.error = null;
      state.sidebarOpen = false;
    },
    setSidebarOpen: (state, action) => {
      state.sidebarOpen = Boolean(action.payload);
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSocketStatus: (state, action) => {
      state.socketStatus = action.payload;
    },
    preparePendingSend: (state) => {
      state.loading = true;
      state.error = null;
    },
    setTypingStatus: (state, action) => {
      const { conversationId, isTyping } = action.payload || {};
      if (!state.activeConversationId || state.activeConversationId === conversationId) {
        state.loading = Boolean(isTyping);
      }
    },
    receiveSocketMessage: (state, action) => {
      const { conversation, message } = action.payload || {};
      if (conversation) {
        state.conversations = upsertConversation(state.conversations, conversation);
        if (!state.activeConversationId) {
          state.activeConversationId = conversation._id;
          writeStoredActiveConversationId(conversation._id);
        }
      }

      if (
        message &&
        (!state.activeConversationId || message.conversationId === state.activeConversationId)
      ) {
        const exists = state.messages.some((m) => m._id === message._id);
        if (!exists) {
          state.messages.push(message);
        }
        if (message.role === 'ASSISTANT') {
          state.loading = false;
        }
      }
    },
    setSocketError: (state, action) => {
      const { message, stopped } = action.payload || {};
      state.loading = false;
      if (!stopped && message) {
        state.error = message;
      }
    },
    setMessageFeedbackLocal: (state, action) => {
      const { messageId, rating, comment = '' } = action.payload;
      state.feedbackByMessageId[messageId] = { rating, comment };
    },
    clearChatError: (state) => {
      state.error = null;
    },
    resetChatState: () => {
      writeStoredActiveConversationId(null);
      return { ...initialState, activeConversationId: null };
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchConversations.pending, (state) => {
      state.historyLoading = true;
      state.historyError = null;
    });
    builder.addCase(fetchConversations.fulfilled, (state, action) => {
      state.historyLoading = false;
      state.historyError = null;
      state.conversations = action.payload;

      // Clear stale persisted conversation ID if it no longer exists in MongoDB
      if (
        state.activeConversationId &&
        !action.payload.some((c) => c._id === state.activeConversationId)
      ) {
        state.activeConversationId = null;
        writeStoredActiveConversationId(null);
        state.messages = [];
      }
    });
    builder.addCase(fetchConversations.rejected, (state, action) => {
      state.historyLoading = false;
      state.historyError = action.payload;
    });

    builder.addCase(fetchConversationMessages.pending, (state) => {
      state.messagesLoading = true;
      state.error = null;
    });
    builder.addCase(fetchConversationMessages.fulfilled, (state, action) => {
      const { conversation, messages } = action.payload;
      state.messagesLoading = false;
      state.loading = false;

      if (conversation) {
        state.activeConversationId = conversation._id;
        writeStoredActiveConversationId(conversation._id);
        applyConversationMode(state, conversation);
        state.conversations = upsertConversation(state.conversations, conversation);
      }

      state.messages = messages || [];
      for (const msg of state.messages) {
        if (msg.feedback) {
          state.feedbackByMessageId[msg._id] = {
            _id: msg.feedback._id,
            rating: msg.feedback.rating,
            comment: msg.feedback.comment || '',
          };
        }
      }
    });
    builder.addCase(fetchConversationMessages.rejected, (state, action) => {
      state.messagesLoading = false;
      state.activeConversationId = null;
      writeStoredActiveConversationId(null);
      state.error = action.payload;
    });

    builder.addCase(updateConversationSettings.fulfilled, (state, action) => {
      const updated = action.payload;
      if (updated) {
        state.conversations = upsertConversation(state.conversations, updated);
        if (state.activeConversationId === updated._id) {
          applyConversationMode(state, updated);
        }
      }
    });

    builder.addCase(deleteConversation.fulfilled, (state, action) => {
      const deletedId = action.payload;
      state.conversations = state.conversations.filter((c) => c._id !== deletedId);
      if (state.activeConversationId === deletedId) {
        state.activeConversationId = null;
        writeStoredActiveConversationId(null);
        state.messages = [];
        state.loading = false;
        state.error = null;
      }
    });

    builder.addCase(submitMessageFeedback.pending, (state, action) => {
      const { messageId } = action.meta.arg;
      state.feedbackSavingByMessageId[messageId] = true;
    });
    builder.addCase(submitMessageFeedback.fulfilled, (state, action) => {
      const { messageId, feedback } = action.payload;
      state.feedbackSavingByMessageId[messageId] = false;
      if (feedback) {
        state.feedbackByMessageId[messageId] = {
          _id: feedback._id,
          rating: feedback.rating,
          comment: feedback.comment || '',
        };
      }
    });
    builder.addCase(submitMessageFeedback.rejected, (state, action) => {
      const { messageId } = action.meta.arg;
      state.feedbackSavingByMessageId[messageId] = false;
    });

    builder.addCase(logoutUser.fulfilled, () => {
      writeStoredActiveConversationId(null);
      return { ...initialState, activeConversationId: null };
    });
  },
});

export const {
  setSelectedModel,
  setSelectedChatStyle,
  setActiveConversation,
  startNewChat,
  setSidebarOpen,
  toggleSidebar,
  setSocketStatus,
  preparePendingSend,
  setTypingStatus,
  receiveSocketMessage,
  setSocketError,
  setMessageFeedbackLocal,
  clearChatError,
  resetChatState,
} = chatSlice.actions;

export default chatSlice.reducer;
