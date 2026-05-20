import type { HTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

type BadgeVariant = 'default' | 'sehat' | 'waspada' | 'kritis' | 'bahaya' | 'info' | 'muted';

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant;
};

const badgeVariants: Record<BadgeVariant, string> = {
  default: 'bg-[var(--mint)] text-[var(--primary-dark)]',
  sehat: 'bg-[var(--mint-soft)] text-[var(--primary-dark)]',
  waspada: 'bg-[var(--amber-soft)] text-amber-700',
  kritis: 'bg-[var(--orange-soft)] text-orange-700',
  bahaya: 'bg-[var(--red-soft)] text-red-700',
  info: 'bg-[var(--sky-soft)] text-sky-700',
  muted: 'bg-slate-100 text-[var(--muted)]',
};

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold leading-none',
        badgeVariants[variant],
        className,
      )}
      {...props}
    />
  );
}
