import { Check, ShieldCheck } from 'lucide-react';
import { cn } from '../../../lib/cn';

type StepProgressProps = {
  currentStep: number;
  totalSteps: number;
  steps: string[];
};

export function StepProgress({ currentStep, totalSteps, steps }: StepProgressProps) {
  const progressPercent = Math.round(((currentStep - 1) / totalSteps) * 100);

  return (
    <div className="w-full">
      {/* Mobile view: compact progress pill */}
      <div className="lg:hidden space-y-2.5">
        <div className="flex items-center justify-between text-sm">
          <span className="font-bold text-[var(--ink)]">
            Step {currentStep} <span className="text-slate-500 font-medium">dari {totalSteps}</span>
          </span>
          <span className="text-[var(--primary-dark)] bg-[var(--mint)] px-3 py-0.5 rounded-full text-xs font-bold">
            {steps[currentStep - 1]}
          </span>
        </div>
        <div className="w-full h-2 bg-white rounded-full overflow-hidden shadow-[inset_0_1px_3px_rgba(0,0,0,0.1)]">
          <div
            className="h-full bg-gradient-to-r from-[var(--primary)] to-[var(--primary-dark)] transition-all duration-500 rounded-full"
            style={{ width: `${(currentStep / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      {/* Desktop view: full sidebar stepper */}
      <div className="hidden lg:block">
        {/* Sidebar header */}
        <div className="mb-7">
          <h3 className="font-extrabold text-lg text-[var(--ink)] tracking-tight mb-1">Progress Check-Up</h3>
          <p className="text-[12.5px] text-slate-600 font-medium leading-relaxed">
            Ikuti 5 langkah ringan untuk membaca kondisi usahamu.
          </p>
          {/* Percent done */}
          <div className="mt-3 flex items-center gap-2">
            <div className="flex-1 h-2 rounded-full bg-white overflow-hidden shadow-[inset_0_1px_3px_rgba(0,0,0,0.1)]">
              <div
                className="h-full bg-gradient-to-r from-[var(--primary)] to-[var(--primary-dark)] rounded-full transition-all duration-700"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="text-xs font-bold text-[var(--primary-dark)] shrink-0">{progressPercent}%</span>
          </div>
        </div>

        {/* Vertical stepper */}
        <div className="space-y-1 relative">
          {/* Track line */}
          <div className="absolute top-4 bottom-4 left-[15px] w-[2px] bg-slate-100" />

          {steps.map((step, index) => {
            const stepNum = index + 1;
            const isCompleted = stepNum < currentStep;
            const isActive = stepNum === currentStep;

            return (
              <div key={stepNum} className={cn(
                'flex items-center gap-3 relative z-10 rounded-xl px-2.5 py-2.5 transition-all duration-200',
                isActive ? 'bg-white shadow-sm border border-slate-100' : ''
              )}>
                {/* Number/check circle */}
                <div className={cn(
                  'shrink-0 w-[30px] h-[30px] rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 shadow-sm',
                  isCompleted
                    ? 'bg-[var(--primary)] text-white'
                    : isActive
                    ? 'bg-[var(--primary-dark)] text-white ring-4 ring-[var(--mint)]'
                    : 'bg-white text-slate-400 border-2 border-slate-200'
                )}>
                  {isCompleted ? <Check className="size-3.5" /> : stepNum}
                </div>

                {/* Label */}
                <span className={cn(
                  'text-sm font-semibold transition-colors leading-tight',
                  isActive
                    ? 'text-[var(--ink)]'
                    : isCompleted
                    ? 'text-[var(--ink)]/70'
                    : 'text-slate-400'
                )}>
                  {step}
                  {isActive && (
                    <span className="block text-[11px] font-medium text-slate-500 mt-0.5">Sedang diisi</span>
                  )}
                </span>
              </div>
            );
          })}
        </div>

        {/* Reassurance box */}
        <div className="mt-8 rounded-[18px] border border-slate-100 bg-white/70 p-4 flex items-start gap-3">
          <ShieldCheck className="size-4 text-[var(--primary)] shrink-0 mt-0.5" />
          <div>
            <p className="text-[12.5px] font-bold text-[var(--ink)] mb-0.5">Tenang, ini bukan ujian.</p>
            <p className="text-[11.5px] text-slate-600 font-medium leading-relaxed">
              Isi pakai perkiraan saja. WarasUsaha hanya membantu membaca arah kondisi usaha.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StepProgress;
