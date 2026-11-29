import { createSlice } from '@reduxjs/toolkit';
import {
  CHAT_STYLES,
  MODEL_CATEGORIES,
  RESTRICTED_MODELS,
  formatModelLabel,
  formatStyleLabel,
} from '../../utils/chatConstants.js';

const initialState = {
  activeConversationId: null,
  selectedModel: MODEL_CATEGORIES.GENERAL,
  selectedChatStyle: CHAT_STYLES.CASUAL,
  lastGeneralStyle: CHAT_STYLES.CASUAL,
  conversations: [],
  messages: [],
  feedbackByMessageId: {},
  sidebarOpen: false,
  loading: false,
  error: null,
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
        state.messages = [];
        return;
      }

      state.activeConversationId = conversation._id;
      state.selectedModel = conversation.modelCategory;
      state.selectedChatStyle = RESTRICTED_MODELS.has(conversation.modelCategory)
        ? CHAT_STYLES.INFORMATIVE
        : conversation.chatStyle;
      if (!RESTRICTED_MODELS.has(conversation.modelCategory)) {
        state.lastGeneralStyle = state.selectedChatStyle;
      }
      state.messages = conversation.messages || [];
      state.error = null;
      state.sidebarOpen = false;
    },
    startNewChat: (state) => {
      state.activeConversationId = null;
      state.messages = [];
      state.error = null;
      state.sidebarOpen = false;
    },
    setSidebarOpen: (state, action) => {
      state.sidebarOpen = Boolean(action.payload);
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setMessageFeedbackLocal: (state, action) => {
      const { messageId, rating, comment = '' } = action.payload;
      state.feedbackByMessageId[messageId] = { rating, comment };
    },
    clearChatError: (state) => {
      state.error = null;
    },
    // Temporary UI-only preview turn until Days 9–12 connect MongoDB & Socket.io AI
    sendPreviewMessage: (state, action) => {
      const content = (action.payload || '').trim();
      if (!content) return;

      const now = new Date().toISOString();
      let convId = state.activeConversationId;

      if (!convId) {
        convId = `preview-${Date.now()}`;
        state.activeConversationId = convId;
        const newConv = {
          _id: convId,
          title: content.slice(0, 42) + (content.length > 42 ? '...' : ''),
          modelCategory: state.selectedModel,
          chatStyle: state.selectedChatStyle,
          updatedAt: now,
          messages: [],
        };
        state.conversations.unshift(newConv);
      }

      const userMsg = {
        _id: `msg-user-${Date.now()}`,
        conversationId: convId,
        role: 'USER',
        content,
        status: 'COMPLETED',
        createdAt: now,
      };

      const aiMsg = {
        _id: `msg-ai-${Date.now() + 1}`,
        conversationId: convId,
        role: 'ASSISTANT',
        content: `Preview response (${formatModelLabel(state.selectedModel)} · ${formatStyleLabel(state.selectedChatStyle)} style). Live AI generation and Socket.io streaming will be connected in Days 10–12.`,
        status: 'COMPLETED',
        createdAt: now,
      };

      state.messages.push(userMsg, aiMsg);

      const activeConv = state.conversations.find((c) => c._id === convId);
      if (activeConv) {
        activeConv.messages = state.messages;
        activeConv.updatedAt = now;
      }
    },
  },
});

export const {
  setSelectedModel,
  setSelectedChatStyle,
  setActiveConversation,
  startNewChat,
  setSidebarOpen,
  toggleSidebar,
  setMessageFeedbackLocal,
  clearChatError,
  sendPreviewMessage,
} = chatSlice.actions;

export default chatSlice.reducer;
