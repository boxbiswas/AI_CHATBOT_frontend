import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { LogOut, Settings } from 'lucide-react';
import { toast } from 'react-toastify';
import { logoutUser } from '../../redux/slices/authSlice.js';
import Button from '../ui/Button.jsx';
import UserAvatar from '../ui/UserAvatar.jsx';
import { cn } from '../ui/cn.js';
import { glass2 } from '../ui/glass.js';

// Sidebar footer displaying authenticated user info, profile link, settings link, and logout
export default function UserProfile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    toast.info('Signed out');
    navigate('/login', { replace: true });
  };

  return (
    <div className={cn(glass2, 'flex items-center justify-between gap-2 p-2')}>
      <Link
        to="/profile"
        className="flex min-w-0 flex-1 items-center gap-2 rounded-md p-1 transition-colors duration-150 hover:bg-hover-fill"
        title="View profile"
      >
        <UserAvatar name={user?.name} src={user?.profilePictureUrl} size="md" />
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-text">{user?.name}</p>
          <p className="truncate text-xs text-text-sub">{user?.email}</p>
        </div>
      </Link>

      <div className="flex shrink-0 items-center gap-1">
        <Link to="/settings" aria-label="Chatbot settings" title="Chatbot settings">
          <Button variant="ghost" size="sm" icon aria-label="Settings">
            <Settings size={16} strokeWidth={1.75} />
          </Button>
        </Link>

        <Button
          variant="ghost"
          size="sm"
          icon
          aria-label="Logout"
          title="Logout"
          onClick={handleLogout}
        >
          <LogOut size={16} strokeWidth={1.75} />
        </Button>
      </div>
    </div>
  );
}
