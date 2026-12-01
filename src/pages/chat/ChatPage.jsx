import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import useChatSocket from '../../hooks/useChatSocket.js';
import {
  fetchConversationMessages,
  fetchConversations,
} from '../../redux/slices/chatSlice.js';
import ChatHeader from '../../components/chat/ChatHeader.jsx';
import ChatInput from '../../components/chat/ChatInput.jsx';
import ChatMessages from '../../components/chat/ChatMessages.jsx';
import Sidebar from '../../components/chat/Sidebar.jsx';

// Main chatbot workspace loading saved MongoDB history and real-time Socket.io messaging
export default function ChatPage() {
  const dispatch = useDispatch();
  const { socketStatus, activeConversationId } = useSelector((state) => state.chat);
  const { joinConversation, sendMessage, stopGeneration, reconnectSocket } = useChatSocket();
  const hasLoadedInitialHistory = useRef(false);

  useEffect(() => {
    if (hasLoadedInitialHistory.current) return;
    hasLoadedInitialHistory.current = true;

    dispatch(fetchConversations());
    if (activeConversationId) {
      dispatch(fetchConversationMessages(activeConversationId));
    }
  }, [dispatch, activeConversationId]);

  return (
    <div className="flex h-full gap-4 p-0 text-text lg:p-4">
      <Sidebar onJoinConversation={joinConversation} />

      <main className="flex min-w-0 flex-1 flex-col gap-3 p-3 lg:p-0">
        <ChatHeader socketStatus={socketStatus} onReconnect={reconnectSocket} />
        <ChatMessages />
        <ChatInput onSend={sendMessage} onStop={stopGeneration} />
      </main>
    </div>
  );
}
