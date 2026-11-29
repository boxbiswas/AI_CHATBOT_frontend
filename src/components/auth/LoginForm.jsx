import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, Lock, Mail } from 'lucide-react';
import { toast } from 'react-toastify';
import { clearError, loginUser } from '../../redux/slices/authSlice.js';
import { validateLoginForm } from '../../utils/authValidation.js';
import Button from '../ui/Button.jsx';
import InputField from '../ui/InputField.jsx';

// Login form component handling validation, loading state, and dashboard redirect
export default function LoginForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { loading, error } = useSelector((state) => state.auth);

  const [form, setForm] = useState({
    email: location.state?.registeredEmail || '',
    password: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (error) {
      dispatch(clearError());
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateLoginForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      return;
    }

    try {
      await dispatch(
        loginUser({
          email: form.email.trim().toLowerCase(),
          password: form.password,
        })
      ).unwrap();

      toast.success('Signed in successfully');
      const destination = location.state?.from?.pathname || '/';
      navigate(destination, { replace: true });
    } catch {
      // Server error is displayed inline via Redux auth state
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-md border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger"
        >
          <AlertCircle size={16} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <InputField
        id="login-email"
        name="email"
        type="email"
        label="Email address"
        placeholder="you@example.com"
        autoComplete="email"
        icon={Mail}
        value={form.email}
        onChange={handleChange}
        error={fieldErrors.email}
      />

      <InputField
        id="login-password"
        name="password"
        type="password"
        label="Password"
        placeholder="Enter your password"
        autoComplete="current-password"
        icon={Lock}
        value={form.password}
        onChange={handleChange}
        error={fieldErrors.password}
      />

      <Button type="submit" variant="solid" size="lg" loading={loading} className="w-full">
        Sign in
      </Button>
    </form>
  );
}
