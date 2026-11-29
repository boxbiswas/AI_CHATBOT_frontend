import { useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { sendPreviewMessage } from '../../redux/slices/chatSlice.js';
import Button from '../ui/Button.jsx';
import { cn } from '../ui/cn.js';
import { glass1 } from '../ui/glass.js';

// Bottom message composer supporting Enter-to-send and Shift+Enter newlines
export default function ChatInput() {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.chat);
  const { user } = useSelector((state) => state.auth);
  const assistantName = user?.assistantName || 'AI Assistant';

  const [text, setText] = useState('');
  const isMultiline = text.includes('\n');
  const canSend = Boolean(text.trim()) && !loading;

  const submitMessage = () => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    dispatch(sendPreviewMessage(trimmed));
    setText('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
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
          isMultiline ? 'rounded-lg' : 'rounded-full'
        )}
      >
        <textarea
          rows={isMultiline ? 3 : 1}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={`Message ${assistantName}`}
          aria-label={`Message ${assistantName}`}
          className="max-h-32 min-h-10 flex-1 resize-none bg-transparent px-3 py-2 text-base text-text placeholder:text-text-muted focus:outline-none"
        />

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
      </form>

      <p className="mt-2 text-center text-xs text-text-muted">
        {assistantName} can make mistakes. Check important info.
      </p>
    </div>
  );
}
