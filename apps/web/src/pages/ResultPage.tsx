import { useRef } from 'react';
import { PageShell } from '../components/layout/PageShell';
import { Navbar } from '../components/layout/Navbar';
import { useResultStore } from '../features/result/result.store';

import { ResultEmptyState } from '../features/result/components/ResultEmptyState';
import { ResultScorePanel } from '../features/result/components/ResultScorePanel';
import { AiDiagnosisPanel } from '../features/result/components/AiDiagnosisPanel';
import { LeakPriorityPanel } from '../features/result/components/LeakPriorityPanel';
import { AreaHealthGrid } from '../features/result/components/AreaHealthGrid';
import { NextActionPanel } from '../features/result/components/NextActionPanel';
import { AuditDownloadCard } from '../features/result/components/AuditDownloadCard';
import { DownloadAuditButton } from '../features/result/components/DownloadAuditButton';
import { buildAuditFilename } from '../features/result/utils/auditCardLabels';
import { Stethoscope } from 'lucide-react';

export default function ResultPage() {
  const auditCardRef = useRef<HTMLDivElement>(null);
  const {
    latestCheckupId,
    latestSubmittedAt,
    latestScoringResult: result,
    latestCheckupInput: input,
    latestAiDiagnosis,
  } = useResultStore();

  if (!result) {
    return (
      <PageShell withGradient>
        <Navbar />
        <ResultEmptyState />
      </PageShell>
    );
  }

  const auditFilename = buildAuditFilename(input?.businessName, latestSubmittedAt);

  return (
    <PageShell withGradient>
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 pt-8 pb-20 sm:px-6 lg:px-8">
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">

          {/* Section 1: Header */}
          <header className="text-center space-y-3 pt-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-[var(--mint)] px-4 py-1.5 text-xs font-semibold text-[var(--primary-dark)] mx-auto">
              <Stethoscope className="size-3.5" aria-hidden="true" />
              Hasil Scan Usaha
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[var(--ink)] tracking-tight">
              Hasil scan usaha kamu
            </h1>
            <p className="text-sm sm:text-base text-slate-600 font-medium max-w-lg mx-auto leading-relaxed">
              Ini hasil awal berdasarkan jawaban yang kamu isi. Skor ini membantu kamu melihat bagian mana yang perlu diperhatikan dulu.
            </p>
          </header>

          {/* Section 2: Score Hero */}
          <ResultScorePanel
            totalScore={result.totalScore}
            status={result.status}
            businessName={input?.businessName}
          />

          {/* Section 3: AI Diagnosis */}
          <AiDiagnosisPanel diagnosis={latestAiDiagnosis} />

          {/* Section 4: Leak Priority */}
          <LeakPriorityPanel
            leakAreaKeys={result.leakAreaKeys}
            primaryLeakKey={result.primaryLeakKey}
            areas={result.areas}
          />

          {/* Section 5: Area Health Grid */}
          <AreaHealthGrid areas={result.areas} />

          {/* Section 6: Next Action */}
          <NextActionPanel
            checkupId={latestCheckupId}
            downloadAction={
              <DownloadAuditButton
                targetRef={auditCardRef}
                filename={auditFilename}
                disabled={!input}
              />
            }
          />

        </div>
      </main>

      {input && (
        <div
          className="fixed left-[-9999px] top-0 pointer-events-none"
          aria-hidden="true"
        >
          <AuditDownloadCard
            ref={auditCardRef}
            checkupId={latestCheckupId}
            submittedAt={latestSubmittedAt}
            input={input}
            scoringResult={result}
            aiDiagnosis={latestAiDiagnosis}
          />
        </div>
      )}
    </PageShell>
  );
}
