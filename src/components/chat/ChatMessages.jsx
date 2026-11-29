import { useEffect, useRef } from 'react';
import { Sparkles } from 'lucide-react';
import { useSelector } from 'react-redux';
import { formatModelLabel, formatStyleLabel } from '../../utils/chatConstants.js';
import AIMessage from './AIMessage.jsx';
import UserMessage from './UserMessage.jsx';

// Scrollable message thread displaying empty state, messages, and typing indicator
export default function ChatMessages() {
  const { messages, loading, selectedModel, selectedChatStyle, error } = useSelector(
    (state) => state.chat
  );
  const { user } = useSelector((state) => state.auth);
  const assistantName = user?.assistantName || 'AI Assistant';
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, loading]);

  return (
    <div
      className="mx-auto w-full max-w-chat flex-1 overflow-y-auto px-4 py-6"
      aria-live="polite"
    >
      {messages.length === 0 && !loading ? (
        <div className="flex h-full flex-col items-center justify-center py-12 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent-soft text-accent">
            <Sparkles size={24} strokeWidth={1.75} aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-xl font-semibold tracking-tight text-text">
            Start a conversation with {assistantName}
          </h2>
          <p className="mt-2 max-w-modal text-sm text-text-sub">
            Currently using <span className="font-medium text-text">{formatModelLabel(selectedModel)}</span>{' '}
            mode with <span className="font-medium text-text">{formatStyleLabel(selectedChatStyle)}</span>{' '}
            style.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) =>
            msg.role === 'USER' ? (
              <UserMessage key={msg._id} message={msg} />
            ) : (
              <AIMessage key={msg._id} message={msg} />
            )
          )}

          {loading && (
            <div
              className="inline-flex gap-1 rounded-lg rounded-bl-xs border border-glass-border bg-glass px-4 py-3"
              role="status"
              aria-label={`${assistantName} is typing`}
            >
              {[0, 160, 320].map((delay) => (
                <span
                  key={delay}
                  style={{ animationDelay: `${delay}ms` }}
                  className="h-dot w-dot animate-typing rounded-full bg-text-sub motion-reduce:animate-none"
                />
              ))}
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger"
            >
              {error}
            </div>
          )}
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
