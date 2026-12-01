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
  sidebarOpen: false,
  historyLoading: false,
  historyError: null,
  messagesLoading: false,
  loading: false,
  socketStatus: 'disconnected',
  error: null,
};

// GET /conversations — fetch user's saved conversations from MongoDB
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

// GET /conversations/:id/messages — fetch messages and feedback for an owned conversation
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

// PATCH /conversations/:id — update modelCategory or chatStyle in MongoDB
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

// DELETE /conversations/:id — delete conversation and its messages from MongoDB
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
  clearChatError,
  resetChatState,
} = chatSlice.actions;

export default chatSlice.reducer;
