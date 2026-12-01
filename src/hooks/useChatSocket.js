import { useCallback, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import {
  fetchConversationMessages,
  fetchConversations,
  preparePendingSend,
  receiveSocketMessage,
  setSocketError,
  setSocketStatus,
  setTypingStatus,
} from '../redux/slices/chatSlice.js';
import { connectSocket, disconnectSocket, getSocket } from '../services/socket.js';

// Manage authenticated Socket.io lifecycle, room joins, message events, and reconnection sync
export default function useChatSocket() {
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);
  const { activeConversationId, selectedModel, selectedChatStyle } = useSelector(
    (state) => state.chat
  );

  const activeConversationIdRef = useRef(activeConversationId);
  const selectedModelRef = useRef(selectedModel);
  const selectedChatStyleRef = useRef(selectedChatStyle);

  useEffect(() => {
    activeConversationIdRef.current = activeConversationId;
    selectedModelRef.current = selectedModel;
    selectedChatStyleRef.current = selectedChatStyle;
  }, [activeConversationId, selectedModel, selectedChatStyle]);

  useEffect(() => {
    if (!token) {
      disconnectSocket();
      dispatch(setSocketStatus('disconnected'));
      return;
    }

    dispatch(setSocketStatus('connecting'));
    const socket = connectSocket(token);

    const handleConnect = () => {
      dispatch(setSocketStatus('connected'));

      const currentConvId = activeConversationIdRef.current;
      if (currentConvId) {
        socket.emit('chat:join', { conversationId: currentConvId });
      }
    };

    const handleReconnect = () => {
      dispatch(setSocketStatus('connected'));
      toast.success('Reconnected to chat', { toastId: 'socket-reconnected' });
      dispatch(fetchConversations());

      const currentConvId = activeConversationIdRef.current;
      if (currentConvId) {
        socket.emit('chat:join', { conversationId: currentConvId });
        dispatch(fetchConversationMessages(currentConvId));
      }
    };

    const handleDisconnect = () => {
      dispatch(setSocketStatus('disconnected'));
    };

    const handleReconnectAttempt = () => {
      dispatch(setSocketStatus('reconnecting'));
    };

    const handleReconnectFailed = () => {
      dispatch(setSocketStatus('failed'));
      const message = 'Unable to reconnect to chat server. Click Reconnect to try again.';
      dispatch(setSocketError({ message }));
      toast.error(message, { toastId: 'socket-reconnect-failed' });
    };

    const handleConnectError = (err) => {
      dispatch(setSocketStatus('error'));
      const message = err?.message || 'Socket connection failed';
      dispatch(setSocketError({ message }));
      toast.error(message, { toastId: 'socket-connect-error' });
    };

    const handleChatMessage = (payload) => {
      dispatch(receiveSocketMessage(payload));
    };

    const handleChatTyping = (payload) => {
      dispatch(setTypingStatus(payload));
    };

    const handleChatError = (payload) => {
      dispatch(setSocketError(payload));
      if (payload?.stopped) {
        toast.info(payload.message || 'Response generation stopped');
      } else if (payload?.message) {
        toast.error(payload.message);
      }
    };

    socket.on('connect', handleConnect);
    socket.on('disconnect', handleDisconnect);
    socket.on('connect_error', handleConnectError);
    socket.io.on('reconnect_attempt', handleReconnectAttempt);
    socket.io.on('reconnect_failed', handleReconnectFailed);
    socket.io.on('reconnect', handleReconnect);
    socket.on('chat:message', handleChatMessage);
    socket.on('chat:typing', handleChatTyping);
    socket.on('chat:error', handleChatError);

    if (socket.connected) {
      handleConnect();
    }

    return () => {
      socket.off('connect', handleConnect);
      socket.off('disconnect', handleDisconnect);
      socket.off('connect_error', handleConnectError);
      socket.io.off('reconnect_attempt', handleReconnectAttempt);
      socket.io.off('reconnect_failed', handleReconnectFailed);
      socket.io.off('reconnect', handleReconnect);
      socket.off('chat:message', handleChatMessage);
      socket.off('chat:typing', handleChatTyping);
      socket.off('chat:error', handleChatError);
    };
  }, [dispatch, token]);

  const joinConversation = useCallback((conversationId) => {
    const socket = getSocket();
    if (socket?.connected && conversationId) {
      socket.emit('chat:join', { conversationId });
    }
  }, []);

  const sendMessage = useCallback(
    (rawContent) => {
      const content = (rawContent || '').trim();
      if (!content) return false;

      if (content.length > 4000) {
        toast.error('Message is too long (max 4000 characters)');
        return false;
      }

      const socket = getSocket();
      if (!socket?.connected) {
        toast.error('Connection lost. Reconnecting to chat server...');
        return false;
      }

      dispatch(preparePendingSend());
      socket.emit('chat:send', {
        conversationId: activeConversationIdRef.current,
        content,
        modelCategory: selectedModelRef.current,
        chatStyle: selectedChatStyleRef.current,
      });

      return true;
    },
    [dispatch]
  );

  const stopGeneration = useCallback(() => {
    const socket = getSocket();
    const convId = activeConversationIdRef.current;
    if (socket?.connected && convId) {
      socket.emit('chat:stop', { conversationId: convId });
    }
  }, []);

  const reconnectSocket = useCallback(() => {
    const socket = getSocket();
    if (socket && !socket.connected) {
      dispatch(setSocketStatus('connecting'));
      socket.connect();
    }
  }, [dispatch]);

  return {
    joinConversation,
    sendMessage,
    stopGeneration,
    reconnectSocket,
  };
}
