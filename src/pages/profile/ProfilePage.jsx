import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProfile } from '../../redux/slices/profileSlice.js';
import ProfileForm from '../../components/profile/ProfileForm.jsx';
import AccountInfoCard from '../../components/profile/AccountInfoCard.jsx';

// User profile page displaying editable profile fields and account information
export default function ProfilePage() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchProfile());
  }, [dispatch]);

  return (
    <section className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-text">Profile</h1>
        <p className="mt-1 text-sm text-text-sub">
          Manage your personal details and profile picture.
        </p>
      </div>

      <ProfileForm key={`${user?._id || 'user'}-${user?.updatedAt || ''}`} />
      <AccountInfoCard user={user} />
    </section>
  );
}
