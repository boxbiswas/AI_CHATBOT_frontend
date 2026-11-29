import { MessageSquare } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { setActiveConversation } from '../../redux/slices/chatSlice.js';
import { formatModelLabel } from '../../utils/chatConstants.js';
import { cn } from '../ui/cn.js';

// Scrollable sidebar list of user conversations with active highlight and model label
export default function ConversationList() {
  const dispatch = useDispatch();
  const { conversations, activeConversationId } = useSelector((state) => state.chat);

  if (conversations.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-3 py-8 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-accent">
          <MessageSquare size={20} strokeWidth={1.75} aria-hidden="true" />
        </div>
        <p className="mt-3 text-sm font-medium text-text">No conversations yet</p>
        <p className="mt-1 text-xs text-text-sub">
          Choose a model and send a message to start chatting.
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 space-y-1 overflow-y-auto pr-1" role="list" aria-label="Conversations">
      {conversations.map((conv) => {
        const active = conv._id === activeConversationId;
        return (
          <button
            key={conv._id}
            type="button"
            onClick={() => dispatch(setActiveConversation(conv))}
            className={cn(
              'relative flex h-10 w-full items-center justify-between gap-2 rounded-md px-3 text-left text-sm transition-colors duration-150',
              active
                ? 'bg-accent-soft font-medium text-text before:absolute before:inset-y-2 before:left-0 before:w-px before:bg-accent'
                : 'text-text-sub hover:bg-hover-fill hover:text-text'
            )}
          >
            <span className="truncate">{conv.title || 'New Chat'}</span>
            <span className="shrink-0 rounded-full bg-glass-inset px-2 py-0.5 text-xs text-text-muted">
              {formatModelLabel(conv.modelCategory)}
            </span>
          </button>
        );
      })}
    </div>
  );
}
