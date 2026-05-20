import { Wallet, Package, Users, Activity, TicketPercent, Info } from 'lucide-react';
import type { AreaKey, AreaScore } from '@warasusaha/shared';
import type { RecoveryPlan } from '../recovery.types';
import { areaLabel } from '../utils/recoveryLabels';

const areaIconMap: Record<AreaKey, React.ReactNode> = {
  money: <Wallet className="size-5" aria-hidden="true" />,
  stock: <Package className="size-5" aria-hidden="true" />,
  customer: <Users className="size-5" aria-hidden="true" />,
  dailySales: <Activity className="size-5" aria-hidden="true" />,
  promo: <TicketPercent className="size-5" aria-hidden="true" />,
};

const areaIconSmall: Record<AreaKey, React.ReactNode> = {
  money: <Wallet className="size-3" aria-hidden="true" />,
  stock: <Package className="size-3" aria-hidden="true" />,
  customer: <Users className="size-3" aria-hidden="true" />,
  dailySales: <Activity className="size-3" aria-hidden="true" />,
  promo: <TicketPercent className="size-3" aria-hidden="true" />,
};

const statusLabel: Record<string, { label: string; className: string }> = {
  aman: { label: 'Aman', className: 'bg-emerald-100 text-emerald-700' },
  waspada: { label: 'Waspada', className: 'bg-amber-100 text-amber-700' },
  bahaya: { label: 'Perlu Perhatian', className: 'bg-red-100 text-red-600' },
};

type RecoveryFocusCardProps = {
  plan: RecoveryPlan;
  areaScore?: AreaScore;
};

export function RecoveryFocusCard({ plan, areaScore }: RecoveryFocusCardProps) {
  const status = areaScore?.status ?? null;
  const percentage = areaScore?.percentage ?? null;

  return (
    <div
      className="relative overflow-hidden rounded-[32px] border border-slate-100 bg-gradient-to-br from-white via-white to-[var(--mint-soft)] p-6 sm:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)] animate-in fade-in slide-in-from-bottom-4 duration-500"
      style={{ boxShadow: 'inset 0 2px 8px -2px rgba(16,185,129,0.04), 0 8px 30px rgba(0,0,0,0.03)' }}
    >
      {/* Decorative glow */}
      <div className="absolute -right-24 -top-24 size-48 rounded-full bg-[var(--primary)]/5 blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute -left-24 -bottom-24 size-48 rounded-full bg-[var(--primary)]/5 blur-3xl pointer-events-none" aria-hidden="true" />

      <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-stretch">
        {/* Left Content (2/3 width on desktop) */}
        <div className="md:col-span-2 space-y-4 flex flex-col justify-center">
          <div className="space-y-1">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--primary-dark)]">
              Fokus utama minggu ini
            </p>
            <div className="flex items-center gap-3">
              <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--primary)] text-white shadow-[0_4px_10px_rgba(16,185,129,0.2)]">
                {areaIconMap[plan.primaryFocusAreaKey]}
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--ink)] tracking-tight leading-tight">
                {plan.title}
              </h2>
            </div>
          </div>

          <p className="text-sm text-[var(--muted)] leading-relaxed">
            {plan.description}
          </p>

          {/* Context note from input/scoring */}
          {plan.contextNote && (
            <div className="flex items-start gap-2.5 rounded-2xl bg-white px-4 py-3 border border-[var(--mint)]/40 shadow-[0_2px_8px_rgba(0,0,0,0.01)]">
              <Info className="size-4 text-[var(--primary-dark)] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-xs text-[var(--primary-dark)] font-medium leading-relaxed">
                {plan.contextNote}
              </p>
            </div>
          )}
        </div>

        {/* Right Dashboard/Metrics Side (1/3 width on desktop) */}
        <div className="rounded-2xl bg-slate-50/70 border border-slate-100 p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-500">Status Area</span>
              {status && (
                <span className={`font-bold px-2.5 py-0.5 rounded-full text-[10px] ${statusLabel[status].className}`}>
                  {statusLabel[status].label}
                </span>
              )}
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-baseline">
                <span className="text-xs font-semibold text-slate-500">Kesehatan Area</span>
                {percentage !== null && (
                  <span className="text-lg font-extrabold text-[var(--ink)]">{percentage}%</span>
                )}
              </div>
              {percentage !== null && (
                <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[var(--primary)] rounded-full transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Supporting Areas */}
          {plan.supportingFocusAreaKeys && plan.supportingFocusAreaKeys.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-slate-200/60">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Area Pendukung
              </span>
              <div className="flex flex-wrap gap-1.5">
                {plan.supportingFocusAreaKeys.map((key) => (
                  <span
                    key={key}
                    className="inline-flex items-center gap-1 rounded-lg bg-white border border-slate-200/80 px-2 py-0.5 text-[10px] font-semibold text-slate-600 shadow-sm"
                  >
                    {areaIconSmall[key]}
                    {areaLabel[key]}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
