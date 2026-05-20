import { Clock, Sunrise } from 'lucide-react';

type SampleTomorrowActionCardProps = {
  description: string;
  estimatedTime: string;
};

export function SampleTomorrowActionCard({ description, estimatedTime }: SampleTomorrowActionCardProps) {
  return (
    <div className="rounded-[20px] bg-[var(--mint-soft)]/50 border border-[var(--primary)]/20 p-4 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-3 opacity-10" aria-hidden="true">
        <Sunrise className="size-12" />
      </div>
      <div className="relative z-10 space-y-2.5">
        <div className="flex items-center gap-2">
          <div className="bg-[var(--primary)] text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
            Prioritas
          </div>
          <h4 className="font-bold text-sm text-[var(--ink)]">Langkah Besok Pagi</h4>
        </div>
        <p className="text-[13px] font-medium text-[var(--primary-dark)] leading-relaxed">
          {description}
        </p>
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--primary-dark)]/70">
          <Clock className="size-3" aria-hidden="true" />
          <span>Estimasi: {estimatedTime}</span>
        </div>
      </div>
    </div>
  );
}
