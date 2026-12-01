import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchSettings } from '../../redux/slices/settingsSlice.js';
import AssistantNameForm from '../../components/settings/AssistantNameForm.jsx';

// Settings page dedicated solely to updating the chatbot display name
export default function SettingsPage() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchSettings());
  }, [dispatch]);

  return (
    <section className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-text">Settings</h1>
        <p className="mt-1 text-sm text-text-sub">
          Personalize your assistant display name.
        </p>
      </div>

      <AssistantNameForm />
    </section>
  );
}
