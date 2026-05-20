import { Coins, Package, Users, ShoppingBag, Tag, Activity } from 'lucide-react';
import { Progress } from '../../../components/ui/progress';
import { StatusBadge } from '../../../components/common/StatusBadge';
import type { AreaKey, AreaScore } from '@warasusaha/shared';
import { cn } from '../../../lib/cn';
import type { ReactNode } from 'react';
import { AnimatedNumber } from '../../../components/common/AnimatedNumber';

const AREA_ICONS: Record<AreaKey, ReactNode> = {
  money: <Coins className="size-5" />,
  stock: <Package className="size-5" />,
  customer: <Users className="size-5" />,
  dailySales: <ShoppingBag className="size-5" />,
  promo: <Tag className="size-5" />,
};

const AREA_HINTS: Record<AreaKey, string> = {
  money: 'Mengukur margin dan pemisahan uang usaha.',
  stock: 'Mengukur produk laku dan stok yang susah keluar.',
  customer: 'Mengukur komplain dan pelanggan yang kembali.',
  dailySales: 'Mengukur kondisi jualan dan channel penjualan.',
  promo: 'Mengukur penggunaan promo terhadap kesehatan usaha.',
};

const indicatorClassName = {
  aman: 'bg-[var(--primary)]',
  waspada: 'bg-[var(--amber)]',
  bahaya: 'bg-[var(--red)]',
};

type ResultAreaCardProps = {
  area: AreaScore;
  className?: string;
};

function ResultAreaCard({ area, className }: ResultAreaCardProps) {
  return (
    <div className={cn(
      "rounded-[24px] border border-[var(--border)] bg-white p-5 sm:p-6 shadow-[0_4px_20px_rgba(15,23,42,0.04)] transition-all duration-200 hover:shadow-[0_8px_28px_rgba(15,23,42,0.07)]",
      className
    )}>
      <div className="flex items-start gap-4 mb-4">
        <div className="grid size-11 shrink-0 place-items-center rounded-[14px] bg-[var(--mint)] text-[var(--primary-dark)]">
          {AREA_ICONS[area.key]}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-bold text-[var(--ink)] text-[15px]">{area.label}</h3>
              <p className="text-xs text-slate-500 font-medium mt-0.5">{AREA_HINTS[area.key]}</p>
            </div>
            <StatusBadge status={area.status} />
          </div>
        </div>
      </div>

      {/* Progress section */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-500">
            Skor <AnimatedNumber value={area.score} />/{area.maxScore}
          </span>
          <span className={cn(
            'font-bold',
            area.status === 'aman' && 'text-[var(--primary-dark)]',
            area.status === 'waspada' && 'text-amber-600',
            area.status === 'bahaya' && 'text-red-600',
          )}>
            <AnimatedNumber value={area.percentage} />%
          </span>
        </div>
        <Progress value={area.percentage} indicatorClassName={indicatorClassName[area.status]} className="h-2.5" />
      </div>
    </div>
  );
}

type AreaHealthGridProps = {
  areas: AreaScore[];
};

export function AreaHealthGrid({ areas }: AreaHealthGridProps) {
  return (
    <div className="space-y-5">
      {/* Section header */}
      <div className="flex items-center gap-3 px-1">
        <div className="grid size-9 place-items-center rounded-xl bg-[var(--mint)] text-[var(--primary-dark)]" aria-hidden="true">
          <Activity className="size-4.5" />
        </div>
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-[var(--ink)]">5 Area Kesehatan</h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium">Rincian skor setiap aspek usaha kamu.</p>
        </div>
      </div>

      {/* Grid */}
      <div className="grid gap-5 sm:grid-cols-2">
        {areas.map((area, index) => {
          const isLastOdd = areas.length % 2 === 1 && index === areas.length - 1;
          return (
            <ResultAreaCard
              key={area.key}
              area={area}
              className={cn(
                isLastOdd && 'sm:col-span-2 sm:mx-auto sm:max-w-[calc(50%-0.625rem)] sm:w-full'
              )}
            />
          );
        })}
      </div>
    </div>
  );
}
