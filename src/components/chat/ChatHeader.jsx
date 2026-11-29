import { Menu } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { toggleSidebar } from '../../redux/slices/chatSlice.js';
import Button from '../ui/Button.jsx';
import ThemeToggle from '../ui/ThemeToggle.jsx';
import { cn } from '../ui/cn.js';
import { glass1 } from '../ui/glass.js';
import ChatbotName from './ChatbotName.jsx';
import ModelSelector from './ModelSelector.jsx';

// Top chat header containing sidebar toggle, ChatbotName, ModelSelector, and ThemeToggle
export default function ChatHeader() {
  const dispatch = useDispatch();

  return (
    <header className={cn(glass1, 'flex flex-wrap items-center justify-between gap-3 px-4 py-2')}>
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
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <ModelSelector />
        <ThemeToggle />
      </div>
    </header>
  );
}
