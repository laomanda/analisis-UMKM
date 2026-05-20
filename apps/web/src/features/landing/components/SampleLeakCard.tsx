import { cn } from '../../../lib/cn';

type SampleLeakCardProps = {
  title: string;
  explanation: string;
  accent: 'orange' | 'red' | 'amber';
};

export function SampleLeakCard({ title, explanation, accent }: SampleLeakCardProps) {
  const isOrange = accent === 'orange';
  const isRed = accent === 'red';

  return (
    <div className={cn(
      "p-3 rounded-xl border flex gap-3",
      isOrange ? 'bg-[var(--orange-soft)]/50 border-orange-500/20' :
      isRed ? 'bg-[var(--red-soft)]/50 border-red-500/20' :
      'bg-[var(--amber-soft)]/50 border-amber-500/20'
    )}>
      <div className={cn(
        "mt-0.5 shrink-0 size-2 rounded-full",
        isOrange ? 'bg-orange-500' :
        isRed ? 'bg-red-500' :
        'bg-amber-500'
      )} />
      <div>
        <h5 className="font-bold text-sm text-[var(--ink)]">{title}</h5>
        <p className="text-xs text-slate-600 font-medium mt-1 leading-relaxed">{explanation}</p>
      </div>
    </div>
  );
}
