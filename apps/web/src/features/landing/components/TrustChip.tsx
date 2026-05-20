import type { CSSProperties, ReactNode } from 'react';
import { cn } from '../../../lib/cn';

type TrustChipProps = {
  children: ReactNode;
  icon: ReactNode;
  className?: string;
  style?: CSSProperties;
};

export function TrustChip({ children, icon, className, style }: TrustChipProps) {
  return (
    <span
      style={style}
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/[0.86] px-3 py-2 text-xs font-semibold text-[var(--ink)] shadow-[0_8px_24px_rgba(15,23,42,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[var(--primary)]/20 hover:bg-[var(--mint)] hover:shadow-[0_12px_28px_rgba(15,23,42,0.08)] sm:px-3.5 sm:text-sm',
        className,
      )}
    >
      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[var(--mint)] text-[var(--primary-dark)]">{icon}</span>
      {children}
    </span>
  );
}
