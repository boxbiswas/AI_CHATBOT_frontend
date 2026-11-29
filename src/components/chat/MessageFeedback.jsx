import { useState } from 'react';
import { Send, ThumbsDown, ThumbsUp } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { setMessageFeedbackLocal } from '../../redux/slices/chatSlice.js';
import Button from '../ui/Button.jsx';
import { cn } from '../ui/cn.js';
import { glass2 } from '../ui/glass.js';

// Inline thumbs-up/down and optional feedback input rendered under AI messages
export default function MessageFeedback({ messageId }) {
  const dispatch = useDispatch();
  const savedFeedback = useSelector((state) => state.chat.feedbackByMessageId[messageId]);
  const [showCommentBox, setShowCommentBox] = useState(false);
  const [comment, setComment] = useState(savedFeedback?.comment || '');

  const currentRating = savedFeedback?.rating || null;

  const handleRate = (rating) => {
    dispatch(setMessageFeedbackLocal({ messageId, rating, comment }));
    setShowCommentBox(true);
    toast.success(rating === 'UP' ? 'Feedback recorded' : 'Thanks for the feedback');
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!currentRating) return;
    dispatch(
      setMessageFeedbackLocal({
        messageId,
        rating: currentRating,
        comment: comment.trim(),
      })
    );
    setShowCommentBox(false);
    toast.success('Feedback comment saved');
  };

  return (
    <div className="mt-2 space-y-2">
      <div className="flex items-center gap-2">
        <span className="text-xs text-text-muted">Was this response helpful?</span>

        <Button
          variant="ghost"
          size="sm"
          icon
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
          aria-label="Thumbs down"
          aria-pressed={currentRating === 'DOWN'}
          onClick={() => handleRate('DOWN')}
          className={cn(currentRating === 'DOWN' && 'bg-accent-soft text-accent')}
        >
          <ThumbsDown size={16} strokeWidth={1.75} />
        </Button>
      </div>

      {showCommentBox && (
        <form onSubmit={handleCommentSubmit} className={cn(glass2, 'flex items-center gap-2 p-2')}>
          <input
            type="text"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Tell us how this response could improve..."
            maxLength={500}
            className="h-8 flex-1 bg-transparent px-2 text-sm text-text placeholder:text-text-muted focus:outline-none"
          />
          <Button type="submit" variant="glass" size="sm">
            <Send size={14} strokeWidth={1.75} />
            <span>Save</span>
          </Button>
        </form>
      )}
    </div>
  );
}
