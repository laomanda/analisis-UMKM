import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

type DialogProps = {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: ReactNode;
};

export function Dialog({ open = false, onOpenChange, children }: DialogProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4" onClick={() => onOpenChange?.(false)}>
      {children}
    </div>
  );
}

type DialogSectionProps = {
  className?: string;
  children?: ReactNode;
};

export function DialogContent({ className, children }: DialogSectionProps) {
  return (
    <div
      className={cn('w-full max-w-md rounded-[24px] border border-[var(--border)] bg-white p-6 shadow-[0_16px_48px_rgba(15,23,42,0.14)]', className)}
      onClick={(event) => event.stopPropagation()}
      role="dialog"
      aria-modal="true"
    >
      {children}
    </div>
  );
}

export function DialogHeader({ className, children }: DialogSectionProps) {
  return <div className={cn('mb-4 space-y-1.5', className)}>{children}</div>;
}

export function DialogTitle({ className, children }: DialogSectionProps) {
  return <h2 className={cn('text-xl font-bold text-[var(--ink)]', className)}>{children}</h2>;
}

export function DialogDescription({ className, children }: DialogSectionProps) {
  return <p className={cn('text-sm leading-6 text-[var(--muted)]', className)}>{children}</p>;
}

export function DialogFooter({ className, children }: DialogSectionProps) {
  return <div className={cn('mt-6 flex justify-end gap-3', className)}>{children}</div>;
}
