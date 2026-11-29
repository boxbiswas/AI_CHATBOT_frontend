import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import AuthShell from '../../components/auth/AuthShell.jsx';
import RegisterForm from '../../components/auth/RegisterForm.jsx';

// Public registration route; redirects already-authenticated users to the dashboard
export default function RegisterPage() {
  const { isAuthenticated } = useSelector((state) => state.auth);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <AuthShell
      title="Create account"
      subtitle="Set up your Dialog workspace"
      footerPrompt="Already have an account?"
      footerLinkLabel="Sign in"
      footerTo="/login"
    >
      <RegisterForm />
    </AuthShell>
  );
}
