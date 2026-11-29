import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import AuthShell from '../../components/auth/AuthShell.jsx';
import LoginForm from '../../components/auth/LoginForm.jsx';

// Public login route; redirects authenticated users to the dashboard
export default function LoginPage() {
  const { isAuthenticated } = useSelector((state) => state.auth);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to continue your conversations"
      footerPrompt="New to Dialog?"
      footerLinkLabel="Create an account"
      footerTo="/register"
    >
      <LoginForm />
    </AuthShell>
  );
}
