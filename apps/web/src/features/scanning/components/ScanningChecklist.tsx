import { Check, Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';

const steps = [
  { id: '1', label: 'Membaca jawaban usaha...' },
  { id: '2', label: 'Mencari titik bocor...' },
  { id: '3', label: 'Menyusun skor usaha...' },
  { id: '4', label: 'Menyiapkan langkah awal...' },
];

export function ScanningChecklist() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const timer1 = setTimeout(() => setCurrentStep(1), 450);
    const timer2 = setTimeout(() => setCurrentStep(2), 900);
    const timer3 = setTimeout(() => setCurrentStep(3), 1350);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  const progress = Math.round(((currentStep + 1) / steps.length) * 100);

  return (
    <div className="space-y-4 rounded-2xl bg-[var(--mint)]/20 p-4 sm:p-5 border border-[var(--mint)]/40 shadow-inner">
      <div className="flex items-center justify-between border-b border-[var(--mint)]/30 pb-2.5 mb-2">
        <span className="text-xs font-bold uppercase tracking-wider text-[var(--primary-dark)]">Proses Analisis</span>
        <span className="flex items-center gap-1.5 text-xs font-bold text-[var(--primary)]">
          <span className="size-2 rounded-full bg-[var(--primary)] animate-pulse" />
          Sedang berjalan
        </span>
      </div>
      <ul className="space-y-2.5 text-left">
        {steps.map((step, idx) => {
          const isDone = idx < currentStep;
          const isActive = idx === currentStep;

          return (
            <li
              key={step.id}
              className={`flex items-center gap-2.5 text-sm font-semibold transition-all duration-300 ${
                isDone 
                  ? 'text-slate-700' 
                  : isActive 
                    ? 'text-[var(--primary)] scale-[1.01]' 
                    : 'text-slate-400'
              }`}
            >
              <div className={`grid size-5 place-items-center rounded-lg border transition-all duration-300 shrink-0 ${
                isDone 
                  ? 'bg-[var(--primary)] border-[var(--primary)] text-white font-bold' 
                  : isActive 
                    ? 'border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--primary)]' 
                    : 'border-slate-300 bg-slate-50 text-transparent'
              }`}>
                {isDone ? (
                  <Check className="size-3 stroke-[3px]" />
                ) : isActive ? (
                  <Loader2 className="size-3 animate-spin" />
                ) : (
                  <span className="size-1 rounded-full bg-slate-400" />
                )}
              </div>
              <span className={isActive ? 'font-bold' : 'font-medium'}>{step.label}</span>
            </li>
          );
        })}
      </ul>
      
      {/* Brand Progress Bar */}
      <div className="mt-4 space-y-1.5">
        <div className="flex items-center justify-between text-xs text-slate-500 font-bold">
          <span>Progress</span>
          <span className="text-[var(--primary)]">{progress}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 p-[1px] border border-slate-200/60">
          <div 
            className="h-full rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--primary-dark)] transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
