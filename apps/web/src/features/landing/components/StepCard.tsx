import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';

type StepCardProps = {
  number: string;
  label: string;
  title: string;
  description: string;
  icon: ReactNode;
  className?: string;
  style?: React.CSSProperties;
};

export function StepCard({ number, label, title, description, icon, className, style }: StepCardProps) {
  return (
    <div
      style={style}
      className={cn(
        'card-surface group relative flex flex-col gap-5 p-6 sm:p-8 transition-colors duration-200 hover:!bg-[#F3F4F6]',
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <span className="grid size-14 place-items-center rounded-[18px] bg-gradient-to-br from-[var(--mint)] to-[var(--mint-soft)] text-[var(--primary-dark)] shadow-sm ring-1 ring-[var(--border)]">
          {icon}
        </span>
        <span className="text-5xl font-extrabold leading-none text-[var(--border)]/40 select-none transition-all duration-300 group-hover:text-slate-300 origin-right" aria-hidden="true">
          {number}
        </span>
      </div>

      <div className="space-y-2.5">
        <span className="inline-block rounded-full bg-[var(--mint)] px-3 py-1 text-xs font-semibold text-[var(--primary-dark)]">
          {label}
        </span>
        <h3 className="text-xl font-bold text-[var(--ink)]">{title}</h3>
        <p className="text-sm leading-relaxed text-slate-600 font-medium sm:text-base">{description}</p>
      </div>
    </div>
  );
}
