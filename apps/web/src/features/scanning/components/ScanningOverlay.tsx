import { X, Sparkles } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { ScanningChecklist } from './ScanningChecklist';
import { ScanningPulse } from './ScanningPulse';

type ScanningOverlayProps = {
  onClose?: () => void;
};

export function ScanningOverlay({ onClose }: ScanningOverlayProps) {
  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-md transition-all duration-500 animate-in fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="scanning-title"
    >
      <div className="relative w-full max-w-md overflow-hidden rounded-[32px] border border-white bg-white p-6 sm:p-8 text-center shadow-[0_32px_80px_-10px_rgba(15,23,42,0.18)]">
        {/* Soft mint backdrop glows for elegant premium look */}
        <div className="absolute -left-20 -top-20 size-48 rounded-full bg-[var(--mint)]/20 blur-[50px] pointer-events-none" />
        <div className="absolute -right-20 -bottom-20 size-48 rounded-full bg-[var(--mint)]/20 blur-[50px] pointer-events-none" />

        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            className="absolute right-5 top-5 rounded-full p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition focus-visible:ring-2 focus-visible:ring-[var(--primary)] outline-none"
            aria-label="Tutup halaman analisis"
          >
            <X className="size-4.5" aria-hidden="true" />
          </button>
        ) : null}

        <div className="space-y-6 relative z-10">
          {/* Brand Header Pill */}
          <div className="mx-auto flex w-fit items-center gap-1.5 rounded-full bg-[var(--mint)]/40 px-3.5 py-1 border border-[var(--mint)] shadow-sm">
            <Sparkles className="size-3.5 text-[var(--primary-dark)] animate-[pulse_1.5s_ease-in-out_infinite]" />
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--primary-dark)]">
              WarasUsaha Check-Up
            </span>
          </div>

          <ScanningPulse />

          <div className="space-y-2">
            <h2 
              id="scanning-title" 
              className="text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--ink)]"
            >
              WarasUsaha sedang membaca usahamu...
            </h2>
            <p className="mx-auto max-w-[320px] text-xs sm:text-sm leading-relaxed text-slate-600 font-medium">
              Kami sedang melihat kondisi uang, stok, pelanggan, jualan, dan promo dari jawaban kamu.
            </p>
          </div>

          <ScanningChecklist />

          <div className="space-y-4 pt-1">
            <p className="text-[11px] sm:text-xs text-slate-400 font-semibold animate-pulse">
              Sebentar saja, hasilnya akan muncul otomatis.
            </p>

            {onClose ? (
              <Button 
                variant="secondary" 
                size="sm" 
                onClick={onClose} 
                className="w-full h-11 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-600 font-bold border border-slate-200/80 shadow-sm"
              >
                Tutup Demo
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
