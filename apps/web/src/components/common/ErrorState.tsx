import type { ReactNode } from 'react';

type ErrorStateProps = {
  title: string;
  description: string;
  action?: ReactNode;
};

export function ErrorState({ title, description, action }: ErrorStateProps) {
  return (
    <div className="rounded-[24px] border border-[var(--red)] bg-[var(--red-soft)] p-6">
      <h3 className="font-bold text-red-700">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-red-700">{description}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}
