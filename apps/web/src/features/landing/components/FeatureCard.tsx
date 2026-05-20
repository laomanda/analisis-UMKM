import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';

type FeatureCardProps = {
  title: string;
  description: string;
  icon: ReactNode;
  accent: 'green' | 'sky' | 'amber' | 'orange';
  className?: string;
  style?: React.CSSProperties;
};

export function FeatureCard({ title, description, icon, accent, className, style }: FeatureCardProps) {
  const accentConfig = {
    green: {
      icon: 'bg-[var(--mint-soft)] text-[var(--primary-dark)]',
    },
    sky: {
      icon: 'bg-[var(--sky-soft)] text-sky-700',
    },
    amber: {
      icon: 'bg-[var(--amber-soft)] text-amber-700',
    },
    orange: {
      icon: 'bg-[var(--orange-soft)] text-orange-700',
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
      <div className={cn('grid size-12 shrink-0 place-items-center rounded-[16px] shadow-sm', config.icon)}>
        {icon}
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-bold text-[var(--ink)]">{title}</h3>
        <p className="text-sm leading-relaxed text-slate-600 font-medium">{description}</p>
      </div>
    </div>
  );
}
