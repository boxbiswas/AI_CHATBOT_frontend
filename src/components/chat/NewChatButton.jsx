import { Plus } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { startNewChat } from '../../redux/slices/chatSlice.js';
import Button from '../ui/Button.jsx';

// Full-width glass button starting a fresh conversation without resetting chatbot name
export default function NewChatButton() {
  const dispatch = useDispatch();

  return (
    <Button
      variant="glass"
      size="md"
      onClick={() => dispatch(startNewChat())}
      className="w-full justify-start"
    >
      <Plus size={18} strokeWidth={1.75} aria-hidden="true" />
      <span>New chat</span>
    </Button>
  );
}
