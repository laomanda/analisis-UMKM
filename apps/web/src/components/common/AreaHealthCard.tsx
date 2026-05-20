import type { ReactNode } from 'react';
import { Card, CardContent } from '../ui/card';
import { Progress } from '../ui/progress';
import { StatusBadge } from './StatusBadge';

type AreaHealthCardProps = {
  icon?: ReactNode;
  label: string;
  score?: number;
  percentage: number;
  status: 'aman' | 'waspada' | 'bahaya';
};

const indicatorClassName = {
  aman: 'bg-[var(--primary)]',
  waspada: 'bg-[var(--amber)]',
  bahaya: 'bg-[var(--red)]',
};

export function AreaHealthCard({ icon, label, score, percentage, status }: AreaHealthCardProps) {
  return (
    <Card>
      <CardContent className="space-y-4">
        <div className="flex items-start gap-4">
          <div className="grid size-12 shrink-0 place-items-center rounded-[16px] bg-[var(--mint)] text-[var(--primary-dark)]">
            {icon}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-bold text-[var(--ink)]">{label}</h3>
              <StatusBadge status={status} />
            </div>
            {typeof score === 'number' ? <p className="mt-1 text-sm text-slate-600 font-medium">Skor {score}</p> : null}
          </div>
        </div>
        <Progress value={percentage} indicatorClassName={indicatorClassName[status]} />
      </CardContent>
    </Card>
  );
}
