import type { InputHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        'focus-ring h-12 w-full rounded-[18px] border border-[var(--border)] bg-white px-4 text-sm text-[var(--ink)] cursor-text transition placeholder:text-slate-400 hover:border-[var(--primary)] disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400',
        className,
      )}
      {...props}
    />
  );
}
