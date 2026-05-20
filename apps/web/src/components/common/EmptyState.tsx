import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

type EmptyStateProps = {
  title: string;
  description: string;
  action?: ReactNode;
  icon?: ReactNode;
  className?: string;
};

export function EmptyState({ title, description, action, icon, className }: EmptyStateProps) {
  return (
    <div className={cn('rounded-[24px] border border-dashed border-[var(--border)] bg-white p-8 text-center', className)}>
      {icon ? <div className="mx-auto mb-4 grid size-12 place-items-center rounded-[16px] bg-[var(--mint)] text-[var(--primary-dark)]">{icon}</div> : null}
      <h3 className="text-lg font-bold text-[var(--ink)]">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600 font-medium">{description}</p>
      {action ? <div className="mt-5 flex justify-center">{action}</div> : null}
    </div>
  );
}
