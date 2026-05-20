import { AREA_LABELS, type AiDiagnosis } from '@warasusaha/shared';
import { Info, Lightbulb, Sparkles, Target } from 'lucide-react';

type AiDiagnosisPanelProps = {
  diagnosis: AiDiagnosis | null;
};

export function AiDiagnosisPanel({ diagnosis }: AiDiagnosisPanelProps) {
  if (!diagnosis) {
    return (
      <section className="rounded-[24px] border border-[var(--border)] bg-white/80 p-5 text-sm text-[var(--muted)] shadow-[0_4px_20px_rgba(15,23,42,0.04)]">
        Analisis otomatis belum tersedia untuk hasil ini.
      </section>
    );
  }

  const generatedLabel =
    diagnosis.generatedBy === 'gemini' ? 'Dibaca otomatis' : 'Analisis dasar';

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-3 px-1 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div
            className="grid size-9 place-items-center rounded-xl bg-[var(--mint)] text-[var(--primary-dark)]"
            aria-hidden="true"
          >
            <Sparkles className="size-4.5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[var(--ink)] sm:text-xl">
              Analisis WarasUsaha
            </h2>
            <p className="text-xs text-slate-600 font-medium sm:text-sm">
              Penjelasan singkat dari hasil scan usaha kamu.
            </p>
          </div>
        </div>

        <span className="w-fit rounded-full border border-[var(--primary)]/15 bg-[var(--mint-soft)] px-3 py-1 text-xs font-semibold text-[var(--primary-dark)]">
          {generatedLabel}
        </span>
      </div>

      <div className="rounded-[28px] border border-[var(--border)] bg-gradient-to-br from-white via-white to-[var(--mint-soft)] p-5 shadow-[0_10px_32px_rgba(15,23,42,0.05)] sm:p-6">
        <div className="grid gap-5 md:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-wide text-[var(--primary-dark)]">
              Ringkasan
            </p>
            <p className="text-sm leading-relaxed text-[var(--ink)] sm:text-base">
              {diagnosis.summary}
            </p>
          </div>

          <div className="rounded-[20px] border border-[var(--primary)]/10 bg-white/80 p-4">
            <div className="mb-2 flex items-center gap-2 text-sm font-bold text-[var(--ink)]">
              <Lightbulb className="size-4 text-[var(--primary-dark)]" aria-hidden="true" />
              Insight utama
            </div>
            <p className="text-sm leading-relaxed text-slate-700 font-medium">
              {diagnosis.mainInsight}
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {diagnosis.leakExplanations.map((item) => (
          <div
            key={item.areaKey}
            className="rounded-[24px] border border-[var(--border)] bg-white p-4 shadow-[0_4px_20px_rgba(15,23,42,0.04)]"
          >
            <p className="mb-1 text-xs font-semibold text-[var(--primary-dark)]">
              {AREA_LABELS[item.areaKey]}
            </p>
            <h3 className="text-sm font-bold text-[var(--ink)]">{item.title}</h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 font-medium">
              {item.explanation}
            </p>
            <p className="mt-3 rounded-2xl bg-[var(--mint-soft)] px-3 py-2 text-xs leading-relaxed text-[var(--primary-dark)]">
              {item.practicalHint}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-[24px] border border-[var(--primary)]/15 bg-white p-5 shadow-[0_6px_24px_rgba(15,23,42,0.04)]">
        <div className="mb-3 flex items-center gap-2 text-sm font-bold text-[var(--ink)]">
          <Target className="size-4 text-[var(--primary-dark)]" aria-hidden="true" />
          Fokus perbaikan pertama
        </div>
        <div className="space-y-2">
          <p className="font-semibold text-[var(--ink)]">{diagnosis.recommendedFocus.title}</p>
          <p className="text-sm leading-relaxed text-slate-700 font-medium">
            {diagnosis.recommendedFocus.reason}
          </p>
          <p className="rounded-2xl bg-[var(--mint)] px-4 py-3 text-sm font-semibold leading-relaxed text-[var(--primary-dark)]">
            {diagnosis.recommendedFocus.firstAction}
          </p>
        </div>
      </div>

      <p className="flex items-start gap-2 px-1 text-xs leading-relaxed text-slate-500 font-medium">
        <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
        {diagnosis.cautionNote}
      </p>
    </section>
  );
}
