import { useState } from 'react';
import { Send, ThumbsDown, ThumbsUp } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { submitMessageFeedback } from '../../redux/slices/chatSlice.js';
import Button from '../ui/Button.jsx';
import { cn } from '../ui/cn.js';
import { glass2 } from '../ui/glass.js';

// Persistent thumbs-up/down and optional feedback input rendered under AI messages
export default function MessageFeedback({ messageId }) {
  const dispatch = useDispatch();
  const savedFeedback = useSelector((state) => state.chat.feedbackByMessageId[messageId]);
  const isSaving = useSelector((state) => Boolean(state.chat.feedbackSavingByMessageId[messageId]));

  const [draftComment, setDraftComment] = useState(null);
  const [boxExpanded, setBoxExpanded] = useState(false);

  const currentRating = savedFeedback?.rating || null;
  const savedComment = savedFeedback?.comment || '';
  const displayComment = draftComment ?? savedComment;
  const showCommentBox = boxExpanded || Boolean(currentRating) || Boolean(savedComment);

  const handleRate = async (rating) => {
    try {
      await dispatch(
        submitMessageFeedback({
          messageId,
          rating,
          comment: displayComment.trim(),
        })
      ).unwrap();
      setBoxExpanded(true);
      toast.success(savedFeedback ? 'Rating updated' : 'Feedback saved');
    } catch (err) {
      toast.error(err || 'Could not save feedback');
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!currentRating) {
      toast.info('Please select thumbs up or thumbs down first');
      return;
    }

    const trimmed = displayComment.trim();
    try {
      await dispatch(
        submitMessageFeedback({
          messageId,
          rating: currentRating,
          comment: trimmed,
        })
      ).unwrap();
      setDraftComment(null);
      toast.success('Feedback comment saved');
    } catch (err) {
      toast.error(err || 'Could not save comment');
    }
  };

  return (
    <div className="mt-2 space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs text-text-muted">Was this response helpful?</span>

        <Button
          variant="ghost"
          size="sm"
          icon
          disabled={isSaving}
          aria-label="Thumbs up"
          aria-pressed={currentRating === 'UP'}
          onClick={() => handleRate('UP')}
          className={cn(currentRating === 'UP' && 'bg-accent-soft text-accent')}
        >
          <ThumbsUp size={16} strokeWidth={1.75} />
        </Button>

        <Button
          variant="ghost"
          size="sm"
          icon
          disabled={isSaving}
          aria-label="Thumbs down"
          aria-pressed={currentRating === 'DOWN'}
          onClick={() => handleRate('DOWN')}
          className={cn(currentRating === 'DOWN' && 'bg-accent-soft text-accent')}
        >
          <ThumbsDown size={16} strokeWidth={1.75} />
        </Button>
      </div>

      {showCommentBox && (
        <div className="space-y-1">
          <label
            htmlFor={`feedback-comment-${messageId}`}
            className="block text-xs font-medium text-text-sub"
          >
            Optional feedback
          </label>
          <form onSubmit={handleCommentSubmit} className={cn(glass2, 'flex items-center gap-2 p-2')}>
            <input
              id={`feedback-comment-${messageId}`}
              type="text"
              value={displayComment}
              onChange={(e) => setDraftComment(e.target.value)}
              placeholder="Tell us how this response could improve..."
              maxLength={1000}
              disabled={isSaving}
              className="h-8 flex-1 bg-transparent px-2 text-sm text-text placeholder:text-text-muted focus:outline-none"
            />
            <Button
              type="submit"
              variant="glass"
              size="sm"
              loading={isSaving}
              disabled={!currentRating || displayComment.trim() === savedComment}
            >
              <Send size={14} strokeWidth={1.75} />
              <span>Save</span>
            </Button>
          </form>
        </div>
      )}
    </div>
  );
}
