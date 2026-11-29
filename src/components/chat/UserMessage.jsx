import { useSelector } from 'react-redux';
import UserAvatar from '../ui/UserAvatar.jsx';

// Right-aligned user message bubble in Aurora Frost accent styling
export default function UserMessage({ message }) {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="flex animate-message-in items-end justify-end gap-2 motion-reduce:animate-none">
      <div className="max-w-3/4 rounded-lg rounded-br-xs bg-accent px-4 py-2 text-base text-on-accent">
        <p className="whitespace-pre-wrap break-words">{message.content}</p>
      </div>
      <UserAvatar name={user?.name} src={user?.profilePictureUrl} size="md" />
    </div>
  );
}
