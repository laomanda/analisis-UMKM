import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { RotateCcw, ChevronLeft, Sparkles } from 'lucide-react';

type RecoveryNextActionProps = {
  checkupId?: string | null;
  downloadAction?: ReactNode;
};

export function RecoveryNextAction({ checkupId, downloadAction }: RecoveryNextActionProps) {
  const resultPath = `/result/${checkupId ?? 'demo-checkup'}`;

  return (
    <div className="rounded-[32px] border border-slate-100 bg-gradient-to-br from-white via-white to-[var(--mint-soft)] p-6 sm:p-8 lg:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.02)] animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8">
        
        {/* Left Side: Content & Icon */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left max-w-xl">
          <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[var(--primary)] text-white shadow-[0_4px_12px_rgba(16,185,129,0.2)]">
            <Sparkles className="size-5" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <h2 className="text-lg sm:text-xl font-extrabold text-[var(--ink)] tracking-tight">
              Setelah menjalankan rencana ini
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
              Scan ulang usaha kamu untuk melihat apakah skor dan titik bocor mulai membaik setelah menjalankan langkah-langkah di atas.
            </p>
          </div>
        </div>

        {/* Right Side: CTA Actions */}
        <div className="flex flex-col items-center lg:items-end gap-3 w-full lg:w-auto shrink-0">
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
            {/* Primary CTA */}
            <Link
              to="/checkup"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[var(--primary)] px-6 py-3 text-sm font-bold text-white shadow-[0_4px_14px_rgba(16,185,129,0.25)] hover:bg-[var(--primary-dark)] hover:shadow-[0_6px_18px_rgba(16,185,129,0.3)] hover:-translate-y-0.5 active:scale-95 transition-all focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 outline-none w-full sm:w-auto cursor-pointer"
            >
              <RotateCcw className="size-4 text-white" aria-hidden="true" />
              <span className="text-white">Scan Ulang</span>
            </Link>

            {downloadAction}

            {/* Secondary CTA */}
            <Link
              to={resultPath}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-[var(--ink)] hover:bg-slate-50 hover:-translate-y-0.5 active:scale-95 transition-all focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 outline-none w-full sm:w-auto cursor-pointer shadow-sm"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
              <span>Kembali ke Hasil Scan</span>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
