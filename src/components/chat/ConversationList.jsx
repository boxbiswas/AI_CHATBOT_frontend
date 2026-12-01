import { AlertCircle, Landmark, MessageSquare, RotateCcw, Sparkles, Trash2, Trophy } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import {
  deleteConversation,
  fetchConversationMessages,
  fetchConversations,
  setSidebarOpen,
} from '../../redux/slices/chatSlice.js';
import {
  MODEL_CATEGORIES,
  formatModelLabel,
  formatStyleLabel,
} from '../../utils/chatConstants.js';
import Button from '../ui/Button.jsx';
import { cn } from '../ui/cn.js';

const MODEL_ICONS = {
  [MODEL_CATEGORIES.GENERAL]: Sparkles,
  [MODEL_CATEGORIES.SPORTS]: Trophy,
  [MODEL_CATEGORIES.FINANCE]: Landmark,
};

const formatConversationDateTime = (value) => {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';

  const now = new Date();
  const timeStr = date.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });

  const isSameDay = (a, b) =>
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);

  if (isSameDay(date, now)) return `Today, ${timeStr}`;
  if (isSameDay(date, yesterday)) return `Yesterday, ${timeStr}`;

  const dateStr = date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  return `${dateStr}, ${timeStr}`;
};

// Scrollable sidebar list loading, opening, and deleting persisted MongoDB conversations
export default function ConversationList({ onJoinConversation }) {
  const dispatch = useDispatch();
  const { conversations, activeConversationId, historyLoading, historyError } = useSelector(
    (state) => state.chat
  );

  const handleSelect = async (conversationId) => {
    dispatch(setSidebarOpen(false));
    onJoinConversation?.(conversationId);
    try {
      await dispatch(fetchConversationMessages(conversationId)).unwrap();
    } catch (err) {
      toast.error(err || 'Could not load conversation messages');
    }
  };

  const handleDelete = async (e, conversationId) => {
    e.stopPropagation();
    try {
      await dispatch(deleteConversation(conversationId)).unwrap();
      toast.info('Conversation deleted');
    } catch (err) {
      toast.error(err || 'Could not delete conversation');
    }
  };

  if (historyLoading && conversations.length === 0) {
    return (
      <div className="space-y-2 py-2" aria-label="Loading conversations">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="h-12 rounded-md bg-glass-inset animate-pulse motion-reduce:animate-none"
          />
        ))}
      </div>
    );
  }

  if (historyError && conversations.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-3 py-8 text-center">
        <AlertCircle size={20} strokeWidth={1.75} className="text-danger" aria-hidden="true" />
        <p className="mt-2 text-sm font-medium text-text">Could not load history</p>
        <p className="mt-1 text-xs text-text-sub">{historyError}</p>
        <Button
          variant="glass"
          size="sm"
          onClick={() => dispatch(fetchConversations())}
          className="mt-3"
        >
          <RotateCcw size={14} strokeWidth={1.75} />
          <span>Retry</span>
        </Button>
      </div>
    );
  }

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
        const CategoryIcon = MODEL_ICONS[conv.modelCategory] || Sparkles;
        const styleSuffix =
          conv.modelCategory === MODEL_CATEGORIES.GENERAL && conv.chatStyle
            ? ` · ${formatStyleLabel(conv.chatStyle)}`
            : '';

        return (
          <div
            key={conv._id}
            role="listitem"
            className={cn(
              'group relative flex items-center gap-1 rounded-md px-2 py-2 transition-colors duration-150',
              active
                ? 'bg-accent-soft text-text before:absolute before:inset-y-2 before:left-0 before:w-px before:bg-accent'
                : 'text-text-sub hover:bg-hover-fill hover:text-text'
            )}
          >
            <button
              type="button"
              onClick={() => handleSelect(conv._id)}
              className="flex min-w-0 flex-1 flex-col gap-1 px-1 text-left"
            >
              <span className={cn('truncate text-sm', active ? 'font-medium text-text' : 'text-text')}>
                {conv.title || 'New Chat'}
              </span>

              <span className="flex items-center gap-2 text-xs text-text-muted">
                <span className="inline-flex items-center gap-1">
                  <CategoryIcon size={12} strokeWidth={1.75} aria-hidden="true" />
                  <span>
                    {formatModelLabel(conv.modelCategory)}
                    {styleSuffix}
                  </span>
                </span>
                {conv.updatedAt && (
                  <span className="truncate">{formatConversationDateTime(conv.updatedAt)}</span>
                )}
              </span>
            </button>

            <button
              type="button"
              aria-label={`Delete ${conv.title || 'conversation'}`}
              title="Delete conversation"
              onClick={(e) => handleDelete(e, conv._id)}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-text-muted opacity-100 transition-opacity hover:bg-hover-fill hover:text-danger focus:opacity-100 lg:opacity-0 lg:group-hover:opacity-100"
            >
              <Trash2 size={14} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
