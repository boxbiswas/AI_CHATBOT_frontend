import { useState } from 'react';
import { ArrowUp, Square } from 'lucide-react';
import { useSelector } from 'react-redux';
import Button from '../ui/Button.jsx';
import { cn } from '../ui/cn.js';
import { glass1 } from '../ui/glass.js';

const MAX_MESSAGE_LENGTH = 4000;

// Bottom message composer enforcing non-empty / max-length checks and Socket.io stop control
export default function ChatInput({ onSend, onStop }) {
  const { loading, activeConversationId } = useSelector((state) => state.chat);
  const { user } = useSelector((state) => state.auth);
  const assistantName = user?.assistantName || 'AI Assistant';

  const [text, setText] = useState('');
  const trimmedLength = text.trim().length;
  const isTooLong = trimmedLength > MAX_MESSAGE_LENGTH;
  const showCounter = text.length >= 3500;
  const isMultiline = text.includes('\n');
  const canSend = trimmedLength > 0 && !isTooLong && !loading;

  const submitMessage = () => {
    const trimmed = text.trim();
    if (!trimmed || trimmed.length > MAX_MESSAGE_LENGTH || loading) return;
    const sent = onSend?.(trimmed);
    if (sent !== false) {
      setText('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loading && activeConversationId) {
      onStop?.();
      return;
    }
    submitMessage();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submitMessage();
    }
  };

  return (
    <div className="mx-auto w-full max-w-chat px-4 pb-4 pb-safe">
      <form
        onSubmit={handleSubmit}
        className={cn(
          glass1,
          'flex items-end gap-2 p-3',
          isMultiline ? 'rounded-lg' : 'rounded-full',
          isTooLong && 'border-danger'
        )}
      >
        <textarea
          rows={isMultiline ? 3 : 1}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={`Message ${assistantName}`}
          aria-label={`Message ${assistantName}`}
          aria-invalid={isTooLong || undefined}
          className="max-h-32 min-h-10 flex-1 resize-none bg-transparent px-3 py-2 text-base text-text placeholder:text-text-muted focus:outline-none"
        />

        {loading && activeConversationId ? (
          <Button
            type="submit"
            variant="danger"
            size="md"
            icon
            aria-label="Stop response generation"
            title="Stop generating"
            className="rounded-full"
          >
            <Square size={16} strokeWidth={1.75} />
          </Button>
        ) : (
          <Button
            type="submit"
            variant="solid"
            size="md"
            icon
            disabled={!canSend}
            aria-label="Send message"
            className="rounded-full"
          >
            <ArrowUp size={18} strokeWidth={1.75} />
          </Button>
        )}
      </form>

      <div className="mt-2 flex items-center justify-between gap-2 px-1 text-xs">
        <p className={cn(isTooLong ? 'text-danger' : 'text-text-muted')}>
          {isTooLong
            ? `Message is too long (${trimmedLength}/${MAX_MESSAGE_LENGTH} characters).`
            : `${assistantName} can make mistakes. Check important info.`}
        </p>

        {showCounter && (
          <span className={cn('tabular-nums', isTooLong ? 'text-danger' : 'text-text-sub')}>
            {trimmedLength}/{MAX_MESSAGE_LENGTH}
          </span>
        )}
      </div>
    </div>
  );
}
