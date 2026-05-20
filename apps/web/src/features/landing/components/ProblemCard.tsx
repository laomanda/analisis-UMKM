import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';

type ProblemCardProps = {
  title: string;
  description: string;
  icon: ReactNode;
  accent: 'amber' | 'red' | 'sky' | 'orange';
  badge?: string;
  className?: string;
  style?: React.CSSProperties;
};

export function ProblemCard({ title, description, icon, accent, badge, className, style }: ProblemCardProps) {
  const accentConfig = {
    amber: {
      icon: 'bg-[var(--amber-soft)] text-amber-700',
      line: 'bg-[var(--amber)]',
      badge: 'bg-[var(--amber-soft)] text-amber-700',
    },
    orange: {
      icon: 'bg-[var(--orange-soft)] text-orange-700',
      line: 'bg-[var(--orange)]',
      badge: 'bg-[var(--orange-soft)] text-orange-700',
    },
    red: {
      icon: 'bg-[var(--red-soft)] text-red-700',
      line: 'bg-[var(--red)]',
      badge: 'bg-[var(--red-soft)] text-red-700',
    },
    sky: {
      icon: 'bg-[var(--sky-soft)] text-sky-700',
      line: 'bg-[var(--sky)]',
      badge: 'bg-[var(--sky-soft)] text-sky-700',
    },
  };

  const config = accentConfig[accent];

  return (
    <div
      style={style}
      className={cn(
        'card-surface group relative flex flex-col gap-4 p-5 sm:p-6 transition-colors duration-200 hover:!bg-[#F3F4F6]',
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className={cn('grid size-12 shrink-0 place-items-center rounded-[16px] shadow-sm', config.icon)}>
          {icon}
        </div>
        {badge && (
          <span className={cn('rounded-full px-2.5 py-1 text-[11px] font-semibold', config.badge)}>
            {badge}
          </span>
        )}
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-bold text-[var(--ink)]">{title}</h3>
        <p className="text-sm leading-relaxed text-slate-600 font-medium">{description}</p>
      </div>
    </div>
  );
}
