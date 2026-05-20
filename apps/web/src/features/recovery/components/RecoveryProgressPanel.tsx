import { useState } from 'react';
import { RotateCcw, CheckCircle2, AlertTriangle } from 'lucide-react';
import { useRecoveryProgressStore } from '../recovery.store';
import { getRecoveryItemId } from '../utils/recoveryProgress';
import type { RecoveryPlan } from '../recovery.types';

type RecoveryProgressPanelProps = {
  plan: RecoveryPlan;
};

function getMotivationalText(pct: number): string {
  if (pct === 0) return 'Mulai dari satu langkah kecil dulu.';
  if (pct < 50) return 'Lumayan, lanjutkan pelan-pelan.';
  if (pct < 100) return 'Sudah setengah jalan. Pertahankan ritmenya.';
  return 'Mantap! Rencana pulih kamu sudah selesai dijalankan.';
}

export function RecoveryProgressPanel({ plan }: RecoveryProgressPanelProps) {
  const { checkedItems, resetProgress } = useRecoveryProgressStore();
  const [showConfirm, setShowConfirm] = useState(false);

  const allItemIds = plan.days.flatMap((day) =>
    day.actionItems.map((_, idx) => getRecoveryItemId(day.day, idx)),
  );
  const totalItems = allItemIds.length;
  const doneItems = allItemIds.filter((id) => checkedItems[id]).length;
  const percentage = totalItems > 0 ? Math.round((doneItems / totalItems) * 100) : 0;
  const motivational = getMotivationalText(percentage);

  const isCompleted = percentage === 100;

  return (
    <>
      <div
        className={`rounded-[24px] border transition-all duration-500 p-5 sm:p-6 ${
          isCompleted
            ? 'border-[var(--primary)] bg-gradient-to-br from-white via-[var(--mint-soft)] to-white shadow-[0_8px_30px_rgba(16,185,129,0.08)]'
            : 'border-[var(--mint)] bg-white shadow-[0_2px_12px_rgba(15,23,42,0.04)]'
        }`}
        style={{ boxShadow: isCompleted ? '0 8px 30px rgba(16,185,129,0.08)' : 'inset 0 2px 8px -2px rgba(16,185,129,0.06), 0 2px 12px rgba(15,23,42,0.04)' }}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-[var(--ink)]">
                {isCompleted ? 'Rencana pulih selesai!' : 'Progress rencana pulih'}
              </h2>
              {isCompleted && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--primary)] px-2 py-0.5 text-[9px] font-bold text-white uppercase tracking-wider">
                  Siap scan ulang
                </span>
              )}
            </div>
            <p className="text-xs text-slate-600 font-medium">
              {isCompleted
                ? 'Rencana pulih selesai. Kamu bisa scan ulang untuk melihat perubahan.'
                : `${doneItems} dari ${totalItems} langkah selesai`}
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {isCompleted ? (
              <CheckCircle2 className="size-7 text-[var(--primary)] animate-bounce" aria-hidden="true" />
            ) : (
              <span className="text-2xl font-extrabold text-[var(--primary)]">{percentage}%</span>
            )}
            {doneItems > 0 && (
              <button
                type="button"
                onClick={() => setShowConfirm(true)}
                className="grid size-8 place-items-center rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50 active:scale-95 transition-all focus-visible:ring-2 focus-visible:ring-red-400 outline-none cursor-pointer"
                aria-label="Reset semua progres"
                title="Reset progres"
              >
                <RotateCcw className="size-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-4 space-y-2">
          <div
            className="h-3 w-full overflow-hidden rounded-full bg-[var(--mint)] shadow-inner"
            style={{ boxShadow: 'inset 0 2px 6px rgba(16,185,129,0.15)' }}
            role="progressbar"
            aria-valuenow={percentage}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Progress rencana pulih ${percentage} persen`}
          >
            <div
              className={`h-full rounded-full transition-all duration-700 ${
                isCompleted
                  ? 'bg-gradient-to-r from-emerald-500 to-[var(--primary)]'
                  : 'bg-gradient-to-r from-[var(--primary)] to-[var(--primary-dark)]'
              }`}
              style={{ width: `${percentage}%` }}
            />
          </div>

          <p className="text-xs text-slate-500 font-semibold italic">{motivational}</p>
        </div>
      </div>

      {/* Premium Confirm Modal Popup Overlay */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300 animate-in fade-in"
            onClick={() => setShowConfirm(false)}
          />
          
          {/* Modal Container */}
          <div
            className="relative w-full max-w-sm rounded-[32px] border border-slate-100 bg-white p-6 sm:p-7 text-center shadow-2xl transition-all duration-300 animate-in fade-in zoom-in-95"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            {/* Warning Icon Badge */}
            <div className="mx-auto mb-4 grid size-12 place-items-center rounded-2xl bg-red-50 text-red-500 shadow-inner">
              <AlertTriangle className="size-6 animate-pulse" aria-hidden="true" />
            </div>

            <div className="space-y-2 mb-6">
              <h3
                id="modal-title"
                className="text-base sm:text-lg font-extrabold text-[var(--ink)] tracking-tight"
              >
                Reset Progress Pemulihan?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                Semua progres checklist yang sudah kamu centang akan hilang dan dimulai kembali dari Hari ke-1.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  resetProgress();
                  setShowConfirm(false);
                }}
                className="inline-flex justify-center items-center rounded-2xl bg-red-500 hover:bg-red-600 active:scale-95 px-4 py-3 text-xs font-bold text-white transition-all shadow-[0_4px_12px_rgba(239,68,68,0.2)] cursor-pointer"
              >
                Ya, Reset
              </button>
              <button
                type="button"
                onClick={() => setShowConfirm(false)}
                className="inline-flex justify-center items-center rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 active:scale-95 px-4 py-3 text-xs font-bold text-slate-700 transition-all cursor-pointer shadow-sm"
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
