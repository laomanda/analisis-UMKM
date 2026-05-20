import { CheckCircle2, Info, Lightbulb, Sparkles, Target } from 'lucide-react';
import type { RecoveryNarrative } from '../recovery.types';

type RecoveryNarrativePanelProps = {
  narrative: RecoveryNarrative | null;
};

export function RecoveryNarrativePanel({ narrative }: RecoveryNarrativePanelProps) {
  if (!narrative) {
    return null;
  }

  const generatedLabel =
    narrative.generatedBy === 'gemini' ? 'Dipersonalisasi' : 'Panduan dasar';

  return (
    <section className="space-y-5 rounded-[28px] border border-[var(--border)] bg-gradient-to-br from-white via-white to-[var(--mint-soft)] p-5 shadow-[0_10px_32px_rgba(15,23,42,0.05)] sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div
            className="grid size-10 place-items-center rounded-2xl bg-[var(--mint)] text-[var(--primary-dark)]"
            aria-hidden="true"
          >
            <Sparkles className="size-5" />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--primary-dark)]">
              Panduan WarasUsaha
            </p>
            <h2 className="text-lg font-extrabold tracking-tight text-[var(--ink)] sm:text-xl">
              Narasi rencana pulih
            </h2>
          </div>
        </div>

        <span className="w-fit rounded-full border border-[var(--primary)]/15 bg-white px-3 py-1 text-xs font-bold text-[var(--primary-dark)] shadow-sm">
          {generatedLabel}
        </span>
      </div>

      <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
        {narrative.opening}
      </p>

      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-2xl border border-[var(--mint)]/50 bg-white/80 p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-bold text-[var(--ink)]">
            <Target className="size-4 text-[var(--primary-dark)]" aria-hidden="true" />
            Kenapa fokus ini
          </div>
          <p className="text-sm leading-relaxed text-slate-700 font-medium">
            {narrative.whyThisFocus}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--mint)]/50 bg-white/80 p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-bold text-[var(--ink)]">
            <Lightbulb className="size-4 text-[var(--primary-dark)]" aria-hidden="true" />
            Strategi 7 hari
          </div>
          <p className="text-sm leading-relaxed text-slate-700 font-medium">
            {narrative.weeklyStrategy}
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white p-4">
        <h3 className="mb-3 text-sm font-bold text-[var(--ink)]">Tips ringan</h3>
        <ul className="grid gap-2 sm:grid-cols-2">
          {narrative.personalTips.map((tip) => (
            <li key={tip} className="flex items-start gap-2 text-sm leading-relaxed text-slate-700">
              <CheckCircle2
                className="mt-0.5 size-4 shrink-0 text-[var(--primary-dark)]"
                aria-hidden="true"
              />
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl bg-[var(--mint)] px-4 py-3 text-sm font-semibold leading-relaxed text-[var(--primary-dark)]">
        {narrative.encouragement}
      </div>

      <p className="flex items-start gap-2 text-xs leading-relaxed text-slate-500 font-medium">
        <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
        {narrative.cautionNote}
      </p>
    </section>
  );
}
