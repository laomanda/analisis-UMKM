import { ScoreRing } from '../../../components/common/ScoreRing';
import { StatusBadge } from '../../../components/common/StatusBadge';
import type { BusinessStatus } from '@warasusaha/shared';

type ResultScorePanelProps = {
  totalScore: number;
  status: BusinessStatus;
  businessName?: string;
};

const STATUS_MESSAGES: Record<BusinessStatus, string> = {
  sehat: 'Usaha kamu terlihat cukup sehat. Tetap jaga kebiasaan baik dan pantau area kecil yang mulai melemah.',
  waspada: 'Usaha kamu masih berjalan, tapi ada beberapa bagian yang perlu segera dirapikan.',
  kritis: 'Ada beberapa sinyal penting yang perlu diperbaiki agar usaha tidak makin berat.',
  bahaya: 'Kondisi usaha perlu perhatian serius. Mulai dari langkah kecil yang paling aman dulu.',
};

const STATUS_GLOW: Record<BusinessStatus, string> = {
  sehat: 'rgba(16,185,129,0.15)',
  waspada: 'rgba(245,158,11,0.15)',
  kritis: 'rgba(249,115,22,0.15)',
  bahaya: 'rgba(239,68,68,0.15)',
};

export function ResultScorePanel({ totalScore, status, businessName }: ResultScorePanelProps) {
  return (
    <div
      className="relative overflow-hidden rounded-[28px] border border-[var(--border)] bg-gradient-to-br from-white via-white to-[var(--mint-soft)] p-6 sm:p-8 lg:p-10 shadow-[0_12px_40px_rgba(15,23,42,0.06)]"
    >
      {/* Decorative glow */}
      <div
        className="absolute -top-20 -right-20 size-64 rounded-full blur-[80px] pointer-events-none"
        style={{ background: STATUS_GLOW[status] }}
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-16 -left-16 size-48 rounded-full blur-[60px] pointer-events-none opacity-60"
        style={{ background: 'rgba(16,185,129,0.08)' }}
        aria-hidden="true"
      />

      <div className="relative flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:gap-10">
        {/* Score Ring */}
        <div className="shrink-0">
          <ScoreRing score={totalScore} status={status} size="lg" />
        </div>

        {/* Info */}
        <div className="flex-1 text-center sm:text-left space-y-4">
          {businessName && (
            <p className="text-sm font-semibold text-slate-500 tracking-wide uppercase">
              {businessName}
            </p>
          )}

          <div className="flex items-center justify-center sm:justify-start gap-3">
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink)]">Skor Usaha</h2>
            <StatusBadge status={status} />
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-slate-700 font-medium max-w-md">
            {STATUS_MESSAGES[status]}
          </p>

          {/* Metric pills */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--mint)] px-3 py-1 text-xs font-semibold text-[var(--primary-dark)]">
              <span className="size-1.5 rounded-full bg-[var(--primary)]" aria-hidden="true" />
              5 area dievaluasi
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-[var(--muted)]">
              Skor {totalScore}/100
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
