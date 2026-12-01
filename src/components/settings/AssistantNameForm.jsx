import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AlertCircle, Bot, Save } from 'lucide-react';
import { toast } from 'react-toastify';
import { clearSettingsError, updateAssistantName } from '../../redux/slices/settingsSlice.js';
import { validateAssistantName } from '../../utils/authValidation.js';
import Button from '../ui/Button.jsx';
import InputField from '../ui/InputField.jsx';
import { cn } from '../ui/cn.js';
import { glass1, glass2 } from '../ui/glass.js';

// Settings form allowing users to update only the chatbot display name
export default function AssistantNameForm() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { loading: settingsLoading, error } = useSelector((state) => state.settings);
  const currentName = user?.assistantName || 'AI Assistant';

  const [newName, setNewName] = useState('');
  const [fieldError, setFieldError] = useState('');

  useEffect(() => {
    return () => {
      dispatch(clearSettingsError());
    };
  }, [dispatch]);

  const trimmedNewName = newName.trim();
  const canSave = Boolean(trimmedNewName) && trimmedNewName !== currentName;

  const handleChange = (e) => {
    setNewName(e.target.value);
    if (fieldError) setFieldError('');
    if (error) dispatch(clearSettingsError());
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateAssistantName(newName);
    if (validationError) {
      setFieldError(validationError);
      return;
    }

    if (trimmedNewName === currentName) {
      setFieldError('New name matches the current chatbot name');
      return;
    }

    try {
      await dispatch(updateAssistantName({ assistantName: trimmedNewName })).unwrap();
      setNewName('');
      toast.success('Chatbot display name updated');
    } catch (err) {
      toast.error(err || 'Failed to update chatbot name');
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className={cn(glass1, 'space-y-5 p-6')}>
      <div>
        <h2 className="text-lg font-medium text-text">Chatbot display name</h2>
        <p className="mt-1 text-sm text-text-sub">
          Customize the name shown for your assistant across all conversations.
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

      <div className={cn(glass2, 'flex items-center justify-between gap-3 p-4')}>
        <div>
          <p className="text-xs text-text-sub">Current name</p>
          <p className="mt-0.5 text-base font-medium text-text">{currentName}</p>
        </div>
        <span className="inline-flex h-badge items-center rounded-full bg-accent-soft px-2 text-xs font-medium text-accent">
          Active
        </span>
      </div>

      <InputField
        id="assistant-new-name"
        name="assistantName"
        type="text"
        label="New name"
        placeholder="e.g. Nova, Jarvis, Coach Max"
        icon={Bot}
        maxLength={60}
        value={newName}
        onChange={handleChange}
        error={fieldError}
        helperText="Changing the display name does not alter the underlying AI model or reset on new chats."
      />

      <div className="flex justify-end border-t border-divider pt-4">
        <Button
          type="submit"
          variant="solid"
          size="md"
          loading={settingsLoading}
          disabled={!canSave}
        >
          <Save size={16} strokeWidth={1.75} />
          <span>Save</span>
        </Button>
      </div>
    </form>
  );
}
