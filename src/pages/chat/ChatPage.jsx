import ChatHeader from '../../components/chat/ChatHeader.jsx';
import ChatInput from '../../components/chat/ChatInput.jsx';
import ChatMessages from '../../components/chat/ChatMessages.jsx';
import Sidebar from '../../components/chat/Sidebar.jsx';

// Main chatbot workspace composing Sidebar, ChatHeader, ChatMessages, and ChatInput
export default function ChatPage() {
  return (
    <div className="flex h-dvh gap-4 p-0 text-text lg:p-4">
      <Sidebar />

      <main className="flex min-w-0 flex-1 flex-col gap-3 p-3 lg:p-0">
        <ChatHeader />
        <ChatMessages />
        <ChatInput />
      </main>
    </div>
  );
}
