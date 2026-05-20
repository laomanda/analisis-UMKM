import { ScoreRing } from '../../../components/common/ScoreRing';
import { StatusBadge } from '../../../components/common/StatusBadge';

type SampleScoreCardProps = {
  score: number;
  status: 'sehat' | 'waspada' | 'kritis' | 'bahaya' | 'aman';
  message: string;
};

export function SampleScoreCard({ score, status, message }: SampleScoreCardProps) {
  return (
    <div className="flex flex-col items-center gap-3 text-center pt-6 pb-6 border-b border-[var(--border)]">
      <ScoreRing score={score} status={status} size="md" />
      <div className="space-y-1.5 flex flex-col items-center">
        <StatusBadge status={status} />
        <p className="text-[13px] font-medium text-slate-600 leading-relaxed mt-1 max-w-[280px]">
          {message}
        </p>
      </div>
    </div>
  );
}
