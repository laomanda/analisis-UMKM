import { ReactNode } from 'react';

type ReviewItemProps = {
  label: string;
  value: ReactNode;
  isWarning?: boolean;
};

export function ReviewItem({ label, value, isWarning = false }: ReviewItemProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start justify-between py-3 border-b border-slate-100 last:border-0 gap-1 sm:gap-4">
      <span className="text-sm text-slate-600 font-semibold sm:w-1/3 shrink-0">
        {label}
      </span>
      <span
        className={`text-sm sm:text-base font-semibold sm:w-2/3 ${
          isWarning ? 'text-amber-600' : 'text-[var(--ink)]'
        }`}
      >
        {value || '-'}
      </span>
    </div>
  );
}
