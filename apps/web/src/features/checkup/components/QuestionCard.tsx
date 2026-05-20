import { ReactNode } from 'react';

type QuestionCardProps = {
  label: string;
  description?: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
};

export function QuestionCard({ label, description, required, error, children }: QuestionCardProps) {
  return (
    <div className="w-full rounded-[20px] border border-slate-100 bg-white shadow-[0_2px_12px_rgba(15,23,42,0.04)] transition-shadow hover:shadow-[0_4px_20px_rgba(15,23,42,0.06)] overflow-hidden">
      <div className="p-5 sm:p-6">
        <div className="mb-4">
          <div className="flex items-start gap-1">
            <label className="text-base sm:text-[17px] leading-snug font-bold text-[var(--ink)]">
              {label}
            </label>
            {required && <span className="text-red-500 font-bold ml-0.5 shrink-0">*</span>}
          </div>
          {description && (
            <p className="text-[13px] text-slate-600 font-medium leading-relaxed mt-1.5">{description}</p>
          )}
        </div>

        <div className="w-full">{children}</div>

        {error && (
          <p className="text-[13px] text-red-500 mt-3 font-semibold animate-in fade-in slide-in-from-top-1">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
