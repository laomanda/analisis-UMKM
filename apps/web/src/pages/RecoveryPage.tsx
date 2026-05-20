import { useRef } from 'react';
import { PageShell } from '../components/layout/PageShell';
import { Navbar } from '../components/layout/Navbar';
import { useResultStore } from '../features/result/result.store';
import { generateRecoveryPlan } from '../features/recovery/utils/recoveryPlan';
import { RecoveryHero } from '../features/recovery/components/RecoveryHero';
import { RecoveryFocusCard } from '../features/recovery/components/RecoveryFocusCard';
import { RecoveryNarrativePanel } from '../features/recovery/components/RecoveryNarrativePanel';
import { RecoveryProgressPanel } from '../features/recovery/components/RecoveryProgressPanel';
import { RecoveryDayCard } from '../features/recovery/components/RecoveryDayCard';
import { RecoveryNextAction } from '../features/recovery/components/RecoveryNextAction';
import { RecoveryEmptyState } from '../features/recovery/components/RecoveryEmptyState';
import { RecoveryDownloadCard } from '../features/recovery/components/RecoveryDownloadCard';
import { DownloadRecoveryButton } from '../features/recovery/components/DownloadRecoveryButton';
import { buildRecoveryFilename } from '../features/recovery/utils/recoveryDownloadLabels';

export default function RecoveryPage() {
  const recoveryCardRef = useRef<HTMLDivElement>(null);
  const {
    latestCheckupId,
    latestSubmittedAt,
    latestScoringResult: result,
    latestCheckupInput: input,
    latestRecoveryPlan,
    latestRecoveryNarrative,
  } = useResultStore();

  if (!result || !input) {
    return (
      <PageShell withGradient>
        <Navbar />
        <RecoveryEmptyState />
      </PageShell>
    );
  }

  const plan =
    latestRecoveryPlan ??
    generateRecoveryPlan({
      primaryLeakKey: result.primaryLeakKey,
      leakAreaKeys: result.leakAreaKeys,
      input,
      scoring: result,
    });

  const primaryAreaScore = result.areas.find((a) => a.key === plan.primaryFocusAreaKey);
  const recoveryFilename = buildRecoveryFilename(input.businessName, latestSubmittedAt);

  return (
    <PageShell withGradient>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 pt-8 pb-20 sm:px-6 lg:px-8">
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">

          {/* Section 1: Hero */}
          <RecoveryHero businessName={input.businessName} />

          {/* Section 2: Focus Card */}
          <RecoveryFocusCard plan={plan} areaScore={primaryAreaScore} />

          {/* Section 3: Recovery Narrative */}
          <RecoveryNarrativePanel narrative={latestRecoveryNarrative} />

          {/* Section 4: Progress Panel */}
          <RecoveryProgressPanel plan={plan} />

          {/* Section 5: 7 Day Cards (Guided Journey Section) */}
          <section aria-labelledby="journey-heading" className="space-y-6 relative">
            {/* Background ambient glow for the journey */}
            <div className="absolute inset-0 bg-radial-gradient from-[var(--mint-soft)]/20 via-transparent to-transparent pointer-events-none -z-10" aria-hidden="true" />
            
            <div className="space-y-1.5 text-center sm:text-left">
              <h2
                id="journey-heading"
                className="text-xl font-extrabold text-[var(--ink)] tracking-tight"
              >
                Jalankan pelan-pelan, hari demi hari
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-2xl leading-relaxed">
                Centang langkah yang sudah kamu lakukan. Fokusnya bukan sempurna, tapi mulai lebih rapi dari kemarin.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-6 pt-2">
              {plan.days.map((day) => (
                <RecoveryDayCard
                  key={day.day}
                  dayData={day}
                  className="w-full md:w-[calc(50%-0.75rem)]"
                />
              ))}
            </div>
          </section>

          {/* Section 6: Next Action */}
          <RecoveryNextAction
            checkupId={latestCheckupId}
            downloadAction={
              <DownloadRecoveryButton
                targetRef={recoveryCardRef}
                filename={recoveryFilename}
                disabled={!plan}
              />
            }
          />

        </div>
      </main>

      <div className="fixed left-[-9999px] top-0 pointer-events-none" aria-hidden="true">
        <RecoveryDownloadCard
          ref={recoveryCardRef}
          checkupId={latestCheckupId}
          submittedAt={latestSubmittedAt}
          input={input}
          scoringResult={result}
          recoveryPlan={plan}
          recoveryNarrative={latestRecoveryNarrative}
        />
      </div>
    </PageShell>
  );
}
