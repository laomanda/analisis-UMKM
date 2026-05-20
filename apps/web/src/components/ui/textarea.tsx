import type { TextareaHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        'focus-ring min-h-32 w-full resize-y rounded-[18px] border border-[var(--border)] bg-white px-4 py-3 text-sm text-[var(--ink)] cursor-text transition placeholder:text-slate-400 hover:border-[var(--primary)] disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400',
        className,
      )}
      {...props}
    />
  );
}
