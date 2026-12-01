import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AlertCircle, Image, Mail, Save, User } from 'lucide-react';
import { toast } from 'react-toastify';
import { clearProfileError, updateProfile } from '../../redux/slices/profileSlice.js';
import { validateProfileForm } from '../../utils/authValidation.js';
import Button from '../ui/Button.jsx';
import InputField from '../ui/InputField.jsx';
import { cn } from '../ui/cn.js';
import { glass1 } from '../ui/glass.js';
import ProfileAvatarPreview from './ProfileAvatarPreview.jsx';

// Editable profile form for name and profile picture URL with live image preview
export default function ProfileForm() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { loading: profileLoading, error } = useSelector((state) => state.profile);

  const [form, setForm] = useState({
    name: user?.name || '',
    profilePictureUrl: user?.profilePictureUrl || '',
  });
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    return () => {
      dispatch(clearProfileError());
    };
  }, [dispatch]);

  const isDirty =
    form.name.trim() !== (user?.name || '') ||
    form.profilePictureUrl.trim() !== (user?.profilePictureUrl || '');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (error) {
      dispatch(clearProfileError());
    }
  };

  const handleClearPhoto = () => {
    setForm((prev) => ({ ...prev, profilePictureUrl: '' }));
    setFieldErrors((prev) => ({ ...prev, profilePictureUrl: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateProfileForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      return;
    }

    try {
      await dispatch(
        updateProfile({
          name: form.name.trim(),
          profilePictureUrl: form.profilePictureUrl.trim(),
        })
      ).unwrap();

      toast.success('Profile updated');
    } catch (err) {
      toast.error(err || 'Failed to update profile');
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className={cn(glass1, 'space-y-5 p-6')}>
      <div>
        <h2 className="text-lg font-medium text-text">Profile information</h2>
        <p className="mt-1 text-sm text-text-sub">
          Update your display name and profile picture URL.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-md border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger"
        >
          <AlertCircle size={16} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <ProfileAvatarPreview
        name={form.name || user?.name}
        previewUrl={form.profilePictureUrl}
        isDirty={form.profilePictureUrl.trim() !== (user?.profilePictureUrl || '')}
        urlError={fieldErrors.profilePictureUrl}
        onClear={handleClearPhoto}
      />

      <div className="space-y-4">
        <InputField
          id="profile-name"
          name="name"
          type="text"
          label="Full name"
          placeholder="Your full name"
          icon={User}
          value={form.name}
          onChange={handleChange}
          error={fieldErrors.name}
        />

        <InputField
          id="profile-email"
          name="email"
          type="email"
          label="Email address"
          icon={Mail}
          value={user?.email || ''}
          readOnly
          disabled
          helperText="Email is linked to your account and cannot be changed here."
          className="opacity-70"
        />

        <InputField
          id="profile-picture-url"
          name="profilePictureUrl"
          type="url"
          label="Profile picture URL"
          placeholder="https://example.com/avatar.png"
          icon={Image}
          value={form.profilePictureUrl}
          onChange={handleChange}
          error={fieldErrors.profilePictureUrl}
          helperText="Paste a direct http or https image link."
        />
      </div>

      <div className="flex justify-end border-t border-divider pt-4">
        <Button
          type="submit"
          variant="solid"
          size="md"
          loading={profileLoading}
          disabled={!isDirty}
        >
          <Save size={16} strokeWidth={1.75} />
          <span>Save changes</span>
        </Button>
      </div>
    </form>
  );
}
