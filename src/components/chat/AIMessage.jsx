import { Bot } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useSelector } from 'react-redux';
import { cn } from '../ui/cn.js';
import { glass1 } from '../ui/glass.js';
import MessageFeedback from './MessageFeedback.jsx';

// Left-aligned AI response bubble with Markdown formatting and inline feedback controls
export default function AIMessage({ message }) {
  const { user } = useSelector((state) => state.auth);
  const assistantName = user?.assistantName || 'AI Assistant';

  return (
    <div className="flex animate-message-in items-start gap-2 motion-reduce:animate-none">
      <span
        aria-hidden="true"
        className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent"
      >
        <Bot size={16} strokeWidth={1.75} />
      </span>

      <div className="min-w-0 max-w-5/6 flex-1">
        <p className="mb-1 text-xs font-medium text-text-sub">{assistantName}</p>
        <div className={cn(glass1, 'rounded-lg rounded-bl-xs px-4 py-3 text-base text-text')}>
          <div className="space-y-2 break-words">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({ children }) => <h3 className="text-lg font-medium text-text">{children}</h3>,
                h2: ({ children }) => <h3 className="text-lg font-medium text-text">{children}</h3>,
                h3: ({ children }) => <h4 className="text-base font-semibold text-text">{children}</h4>,
                ul: ({ children }) => <ul className="list-disc space-y-1 pl-5">{children}</ul>,
                ol: ({ children }) => <ol className="list-decimal space-y-1 pl-5">{children}</ol>,
                a: ({ href, children }) => (
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-accent hover:underline"
                  >
                    {children}
                  </a>
                ),
                code: ({ children }) => (
                  <code className="rounded-sm bg-glass-inset px-1 font-mono text-sm">
                    {children}
                  </code>
                ),
              }}
            >
              {message.content}
            </ReactMarkdown>
          </div>
        </div>

        <MessageFeedback messageId={message._id} />
      </div>
    </div>
  );
}
