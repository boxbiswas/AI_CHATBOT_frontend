import { Menu, RotateCw } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { toggleSidebar } from '../../redux/slices/chatSlice.js';
import Button from '../ui/Button.jsx';
import ThemeToggle from '../ui/ThemeToggle.jsx';
import { cn } from '../ui/cn.js';
import { glass1 } from '../ui/glass.js';
import ChatbotName from './ChatbotName.jsx';
import ModelSelector from './ModelSelector.jsx';

// Top chat header containing sidebar toggle, ChatbotName, connection badge, ModelSelector, and ThemeToggle
export default function ChatHeader({ socketStatus = 'connected', onReconnect }) {
  const dispatch = useDispatch();

  return (
    <header
      className={cn(
        glass1,
        'relative z-30 flex flex-wrap items-center justify-between gap-3 px-4 py-2'
      )}
    >
      <div className="flex min-w-0 items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          icon
          aria-label="Open conversations sidebar"
          onClick={() => dispatch(toggleSidebar())}
          className="lg:hidden"
        >
          <Menu size={18} strokeWidth={1.75} />
        </Button>

        <ChatbotName />

        {(socketStatus === 'reconnecting' || socketStatus === 'connecting') && (
          <span className="inline-flex h-badge items-center rounded-full bg-warning/12 px-2 text-xs font-medium text-warning">
            Connecting...
          </span>
        )}

        {(socketStatus === 'error' || socketStatus === 'failed') && (
          <div className="flex items-center gap-1">
            <span className="inline-flex h-badge items-center rounded-full bg-danger/12 px-2 text-xs font-medium text-danger">
              Offline
            </span>
            {onReconnect && (
              <Button variant="ghost" size="sm" onClick={onReconnect} aria-label="Reconnect chat">
                <RotateCw size={14} strokeWidth={1.75} />
                <span>Reconnect</span>
              </Button>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <ModelSelector />
        <ThemeToggle />
      </div>
    </header>
  );
}
