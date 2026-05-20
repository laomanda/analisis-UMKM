import type { ReactNode } from 'react';
import { Progress } from '../../../components/ui/progress';

type SampleAreaCardProps = {
  icon: ReactNode;
  label: string;
  percentage: number;
  status: 'aman' | 'waspada' | 'bahaya';
};

export function SampleAreaCard({ icon, label, percentage, status }: SampleAreaCardProps) {
  const isAman = status === 'aman';
  const isWaspada = status === 'waspada';

  return (
    <div className="flex items-center gap-3 text-sm">
      <div className="grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--page)] text-[var(--muted)] border border-[var(--border)]">
        {icon}
      </div>
      <div className="flex-1 space-y-1.5">
        <div className="flex justify-between items-center font-medium">
          <div className="flex items-center gap-2">
            <span className="text-[var(--ink)]">{label}</span>
            <span 
              className={`text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-sm ${
                isAman ? 'bg-[var(--mint-soft)] text-[var(--primary-dark)]' : 
                isWaspada ? 'bg-[var(--amber-soft)] text-amber-700' : 
                'bg-[var(--red-soft)] text-red-700'
              }`}
            >
              {status}
            </span>
          </div>
          <span className="text-[var(--muted)]">{percentage}%</span>
        </div>
        <Progress 
          value={percentage} 
          className="h-1.5" 
          indicatorClassName={
            isAman ? 'bg-[var(--primary)]' : 
            isWaspada ? 'bg-[var(--amber)]' : 'bg-[var(--red)]'
          } 
          aria-label={`${label}: ${percentage}%`}
        />
      </div>
    </div>
  );
}
