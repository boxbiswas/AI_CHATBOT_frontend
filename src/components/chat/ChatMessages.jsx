import { useEffect, useRef } from 'react';
import { AlertCircle, Sparkles } from 'lucide-react';
import { useSelector } from 'react-redux';
import { formatModelLabel, formatStyleLabel } from '../../utils/chatConstants.js';
import { cn } from '../ui/cn.js';
import { glass1 } from '../ui/glass.js';
import AIMessage from './AIMessage.jsx';
import UserMessage from './UserMessage.jsx';

// Scrollable message thread displaying loading skeletons, messages, typing dots, and errors
export default function ChatMessages() {
  const { messages, loading, messagesLoading, selectedModel, selectedChatStyle, error } =
    useSelector((state) => state.chat);
  const { user } = useSelector((state) => state.auth);
  const assistantName = user?.assistantName || 'AI Assistant';
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, loading]);

  if (messagesLoading) {
    return (
      <div className="mx-auto w-full max-w-chat flex-1 space-y-4 overflow-y-auto px-4 py-6">
        <div className={cn(glass1, 'ml-auto h-12 w-2/3 animate-pulse motion-reduce:animate-none')} />
        <div className={cn(glass1, 'h-24 w-3/4 animate-pulse motion-reduce:animate-none')} />
      </div>
    );
  }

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
              className="flex items-center gap-2 rounded-lg border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger"
            >
              <AlertCircle size={16} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
