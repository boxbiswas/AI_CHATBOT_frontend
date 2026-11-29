import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import DashboardLayout from '../layouts/DashboardLayout.jsx';
import { cn } from './ui/cn.js';
import { glass1 } from './ui/glass.js';

// Guard for protected routes with session-check skeleton before redirecting
export default function ProtectedRoutes() {
  const { isAuthenticated, authChecking } = useSelector((state) => state.auth);
  const location = useLocation();

  if (authChecking) {
    return (
      <div className="flex min-h-dvh flex-col px-4 py-4 md:px-6 lg:px-8">
        <div className={cn(glass1, 'mx-auto h-12 w-full max-w-chat animate-pulse motion-reduce:animate-none')} />
        <div className={cn(glass1, 'mx-auto mt-6 h-48 w-full max-w-chat animate-pulse motion-reduce:animate-none')} />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <DashboardLayout />;
}
