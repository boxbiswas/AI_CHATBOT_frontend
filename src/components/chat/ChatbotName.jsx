import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Bot } from 'lucide-react';

// Displays the user's personalized chatbot name in the chat header
export default function ChatbotName() {
  const { user } = useSelector((state) => state.auth);
  const assistantName = user?.assistantName || 'AI Assistant';

  return (
    <Link
      to="/settings"
      title="Rename chatbot in Settings"
      className="inline-flex min-w-0 items-center gap-2 rounded-md px-2 py-1 transition-colors duration-150 hover:bg-hover-fill"
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
        <Bot size={18} strokeWidth={1.75} aria-hidden="true" />
      </span>
      <span className="truncate text-base font-semibold text-text">{assistantName}</span>
    </Link>
  );
}
