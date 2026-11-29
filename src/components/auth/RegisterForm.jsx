import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Lock, Mail, User } from 'lucide-react';
import { toast } from 'react-toastify';
import { clearError, registerUser } from '../../redux/slices/authSlice.js';
import { validateRegisterForm } from '../../utils/authValidation.js';
import Button from '../ui/Button.jsx';
import InputField from '../ui/InputField.jsx';

// Registration form component redirecting users to /login after account creation
export default function RegisterForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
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
    const validationErrors = validateRegisterForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      return;
    }

    const normalizedEmail = form.email.trim().toLowerCase();

    try {
      await dispatch(
        registerUser({
          name: form.name.trim(),
          email: normalizedEmail,
          password: form.password,
        })
      ).unwrap();

      toast.success('Account created. Sign in to continue.');
      navigate('/login', {
        replace: true,
        state: { registeredEmail: normalizedEmail },
      });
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
        id="register-name"
        name="name"
        type="text"
        label="Full name"
        placeholder="Aarav Kumar"
        autoComplete="name"
        icon={User}
        value={form.name}
        onChange={handleChange}
        error={fieldErrors.name}
      />

      <InputField
        id="register-email"
        name="email"
        type="email"
        label="Email address"
        placeholder="aarav.kumar@example.com"
        autoComplete="email"
        icon={Mail}
        value={form.email}
        onChange={handleChange}
        error={fieldErrors.email}
      />

      <InputField
        id="register-password"
        name="password"
        type="password"
        label="Password"
        placeholder="At least 6 characters"
        autoComplete="new-password"
        icon={Lock}
        value={form.password}
        onChange={handleChange}
        error={fieldErrors.password}
      />

      <InputField
        id="register-confirm-password"
        name="confirmPassword"
        type="password"
        label="Confirm password"
        placeholder="Re-enter your password"
        autoComplete="new-password"
        icon={Lock}
        value={form.confirmPassword}
        onChange={handleChange}
        error={fieldErrors.confirmPassword}
      />

      <Button type="submit" variant="solid" size="lg" loading={loading} className="w-full">
        Create account
      </Button>
    </form>
  );
}
