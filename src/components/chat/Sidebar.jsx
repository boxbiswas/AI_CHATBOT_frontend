import { X } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { setSidebarOpen } from '../../redux/slices/chatSlice.js';
import Button from '../ui/Button.jsx';
import Wordmark from '../ui/Wordmark.jsx';
import { cn } from '../ui/cn.js';
import { glass1, glass3 } from '../ui/glass.js';
import ConversationList from './ConversationList.jsx';
import NewChatButton from './NewChatButton.jsx';
import UserProfile from './UserProfile.jsx';

// Responsive sidebar: persistent Glass 1 rail on desktop, Glass 3 slide-over drawer on mobile
export default function Sidebar({ onJoinConversation }) {
  const dispatch = useDispatch();
  const { sidebarOpen } = useSelector((state) => state.chat);

  const sidebarContent = (isMobile = false) => (
    <div className="flex h-full flex-col gap-4 p-4">
      <div className="flex items-center justify-between">
        <Wordmark />
        {isMobile && (
          <Button
            variant="ghost"
            size="sm"
            icon
            aria-label="Close sidebar"
            onClick={() => dispatch(setSidebarOpen(false))}
          >
            <X size={18} strokeWidth={1.75} />
          </Button>
        )}
      </div>

      <NewChatButton />

      <div className="flex min-h-0 flex-1 flex-col">
        <p className="mb-2 px-1 text-xs font-medium text-text-muted">Conversations</p>
        <ConversationList onJoinConversation={onJoinConversation} />
      </div>

      <UserProfile />
    </div>
  );

  return (
    <>
      <aside className={cn(glass1, 'hidden h-full w-sidebar shrink-0 lg:block')}>
        {sidebarContent(false)}
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            aria-hidden="true"
            onClick={() => dispatch(setSidebarOpen(false))}
            className="fixed inset-0 bg-scrim backdrop-blur-sm"
          />
          <aside className={cn(glass3, 'relative z-10 h-full w-sidebar rounded-none rounded-r-lg')}>
            {sidebarContent(true)}
          </aside>
        </div>
      )}
    </>
  );
}
