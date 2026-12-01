import { Landmark, Sparkles, Trophy } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import {
  setSelectedChatStyle,
  setSelectedModel,
  updateConversationSettings,
} from '../../redux/slices/chatSlice.js';
import {
  CHAT_STYLES,
  GENERAL_STYLE_OPTIONS,
  MODEL_CATEGORIES,
  MODEL_OPTIONS,
  RESTRICTED_MODELS,
} from '../../utils/chatConstants.js';
import { cn } from '../ui/cn.js';

const MODEL_ICONS = {
  [MODEL_CATEGORIES.GENERAL]: Sparkles,
  [MODEL_CATEGORIES.SPORTS]: Trophy,
  [MODEL_CATEGORIES.FINANCE]: Landmark,
};

// Model category selector paired with conditional General style selector or fixed Informative badge
export default function ModelSelector() {
  const dispatch = useDispatch();
  const { activeConversationId, selectedModel, selectedChatStyle, lastGeneralStyle } = useSelector(
    (state) => state.chat
  );
  const isRestrictedModel = RESTRICTED_MODELS.has(selectedModel);

  const handleModelChange = async (nextModel) => {
    dispatch(setSelectedModel(nextModel));
    if (activeConversationId) {
      const nextStyle = RESTRICTED_MODELS.has(nextModel)
        ? CHAT_STYLES.INFORMATIVE
        : lastGeneralStyle || CHAT_STYLES.CASUAL;
      try {
        await dispatch(
          updateConversationSettings({
            conversationId: activeConversationId,
            modelCategory: nextModel,
            chatStyle: nextStyle,
          })
        ).unwrap();
      } catch (err) {
        toast.error(err || 'Could not update conversation model');
      }
    }
  };

  const handleStyleChange = async (nextStyle) => {
    dispatch(setSelectedChatStyle(nextStyle));
    if (activeConversationId && !isRestrictedModel) {
      try {
        await dispatch(
          updateConversationSettings({
            conversationId: activeConversationId,
            chatStyle: nextStyle,
          })
        ).unwrap();
      } catch (err) {
        toast.error(err || 'Could not update chat style');
      }
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Select model">
        {MODEL_OPTIONS.map((model) => {
          const Icon = MODEL_ICONS[model.value];
          const selected = selectedModel === model.value;

          return (
            <button
              key={model.value}
              type="button"
              aria-pressed={selected}
              title={model.description}
              onClick={() => handleModelChange(model.value)}
              className={cn(
                'inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-sm font-medium transition-colors duration-150',
                selected
                  ? 'border-accent/40 bg-accent-soft text-accent'
                  : 'border-glass-border bg-glass text-text-sub hover:bg-glass-strong hover:text-text'
              )}
            >
              <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>{model.label}</span>
            </button>
          );
        })}
      </div>

      {isRestrictedModel ? (
        <span
          className="inline-flex h-8 items-center rounded-full border border-glass-border bg-glass-inset px-3 text-xs font-medium text-text-sub"
          title="Sports and Finance always use Informative style"
        >
          Chat Style: Informative
        </span>
      ) : (
        <div className="flex items-center gap-2">
          <label htmlFor="general-chat-style" className="sr-only">
            Select Chat Style
          </label>
          <select
            id="general-chat-style"
            aria-label="Select Chat Style"
            value={selectedChatStyle}
            onChange={(e) => handleStyleChange(e.target.value)}
            className="h-8 rounded-md border border-glass-border bg-glass-inset px-3 text-sm font-medium text-text transition-colors duration-150 hover:border-accent-ring focus:border-accent"
          >
            {GENERAL_STYLE_OPTIONS.map((style) => (
              <option key={style.value} value={style.value} className="bg-bg-1 text-text">
                Style: {style.label}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
}
