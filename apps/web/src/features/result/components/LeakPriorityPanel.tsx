import { AlertTriangle, Target, Coins, Package, Users, ShoppingBag, Tag } from 'lucide-react';
import { StatusBadge } from '../../../components/common/StatusBadge';
import type { AreaKey, AreaScore, AreaStatus } from '@warasusaha/shared';
import { AREA_LABELS } from '@warasusaha/shared';
import { cn } from '../../../lib/cn';
import type { ReactNode } from 'react';
import { AnimatedNumber } from '../../../components/common/AnimatedNumber';

type LeakPriorityPanelProps = {
  leakAreaKeys: AreaKey[];
  primaryLeakKey: AreaKey;
  areas: AreaScore[];
};

const AREA_ICONS: Record<AreaKey, ReactNode> = {
  money: <Coins className="size-5" />,
  stock: <Package className="size-5" />,
  customer: <Users className="size-5" />,
  dailySales: <ShoppingBag className="size-5" />,
  promo: <Tag className="size-5" />,
};

const LEAK_EXPLANATIONS: Record<AreaKey, string> = {
  money: 'Uang usaha perlu dirapikan agar omzet, biaya, dan sisa untung lebih jelas.',
  stock: 'Stok perlu dicek agar modal tidak tertahan di produk yang lambat laku.',
  customer: 'Pelanggan perlu diperhatikan agar komplain dan pembelian ulang tidak menurun.',
  dailySales: 'Jualan harian perlu dipantau agar kondisi ramai/sepi lebih mudah dibaca.',
  promo: 'Promo perlu dihitung ulang agar tidak ramai pembeli tapi untung makin tipis.',
};

const STATUS_INDICATOR_COLOR: Record<AreaStatus, string> = {
  aman: 'bg-[var(--primary)]',
  waspada: 'bg-[var(--amber)]',
  bahaya: 'bg-[var(--red)]',
};

export function LeakPriorityPanel({ leakAreaKeys, primaryLeakKey, areas }: LeakPriorityPanelProps) {
  const leakAreas = leakAreaKeys.map((key) => {
    const area = areas.find((a) => a.key === key);
    return area!;
  });

  return (
    <div className="space-y-5">
      {/* Section header */}
      <div className="flex items-center gap-3 px-1">
        <div className="grid size-9 place-items-center rounded-xl bg-amber-100 text-amber-700" aria-hidden="true">
          <AlertTriangle className="size-4.5" />
        </div>
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-[var(--ink)]">3 Titik Bocor Utama</h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium">Area yang sebaiknya kamu perhatikan dulu berdasarkan jawabanmu.</p>
        </div>
      </div>

      {/* Primary leak highlight */}
      <div className="flex items-center gap-2.5 rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 px-4 py-3 sm:px-5">
        <Target className="size-4 text-amber-600 shrink-0" aria-hidden="true" />
        <p className="text-sm text-amber-900">
          Fokus pertama:{' '}
          <strong className="font-bold">{AREA_LABELS[primaryLeakKey]}</strong>
        </p>
      </div>

      {/* Leak cards */}
      <div className="grid gap-3 sm:grid-cols-3">
        {leakAreas.map((area, i) => (
          <div
            key={area.key}
            className={cn(
              'relative overflow-hidden rounded-2xl border p-4 sm:p-5 transition-all duration-200',
              i === 0
                ? 'border-amber-200 bg-gradient-to-br from-amber-50/80 to-orange-50/60 shadow-[0_4px_20px_rgba(245,158,11,0.08)]'
                : 'border-slate-100 bg-white shadow-[0_4px_16px_rgba(15,23,42,0.04)]'
            )}
          >
            {/* Rank badge */}
            <div className={cn(
              'absolute top-3 right-3 grid size-7 place-items-center rounded-lg text-xs font-bold',
              i === 0 ? 'bg-amber-200 text-amber-800' : 'bg-slate-100 text-slate-500'
            )}>
              {i + 1}
            </div>

            <div className="flex items-center gap-3 mb-3">
              <div className={cn(
                'grid size-10 place-items-center rounded-xl',
                i === 0 ? 'bg-amber-100 text-amber-700' : 'bg-[var(--mint)] text-[var(--primary-dark)]'
              )}>
                {AREA_ICONS[area.key]}
              </div>
              <div>
                <h3 className="font-bold text-[var(--ink)] text-sm">{area.label}</h3>
                <div className="flex items-center gap-2 mt-0.5">
                  <div className={cn('size-2 rounded-full', STATUS_INDICATOR_COLOR[area.status])} aria-hidden="true" />
                  <span className="text-xs text-slate-500 font-semibold">
                    <AnimatedNumber value={area.percentage} />%
                  </span>
                  <StatusBadge status={area.status} />
                </div>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-slate-600 font-medium">
              {LEAK_EXPLANATIONS[area.key]}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
