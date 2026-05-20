import type { HTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

export function DropdownMenu({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('relative inline-block text-left', className)} {...props} />;
}

export function DropdownMenuTrigger({ className, ...props }: HTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className={cn('focus-ring rounded-[16px] cursor-pointer', className)} {...props} />;
}

export function DropdownMenuContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('absolute right-0 z-40 mt-2 min-w-44 rounded-[18px] border border-[var(--border)] bg-white p-2 shadow-[0_16px_48px_rgba(15,23,42,0.08)]', className)}
      {...props}
    />
  );
}

export function DropdownMenuItem({ className, ...props }: HTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={cn('focus-ring flex w-full items-center rounded-[12px] px-3 py-2 text-left text-sm text-[var(--ink)] transition hover:bg-[var(--mint)] cursor-pointer', className)}
      {...props}
    />
  );
}
