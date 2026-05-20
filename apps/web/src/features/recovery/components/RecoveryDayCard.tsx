import { Check, Clock, Wallet, Package, Users, Activity, TicketPercent } from 'lucide-react';
import type { AreaKey } from '@warasusaha/shared';
import type { RecoveryDay } from '../recovery.types';
import { useRecoveryProgressStore } from '../recovery.store';
import { areaLabel } from '../utils/recoveryLabels';
import { getRecoveryItemId } from '../utils/recoveryProgress';
import { cn } from '../../../lib/cn';

const areaIconMap: Record<AreaKey, React.ReactNode> = {
  money: <Wallet className="size-3.5" aria-hidden="true" />,
  stock: <Package className="size-3.5" aria-hidden="true" />,
  customer: <Users className="size-3.5" aria-hidden="true" />,
  dailySales: <Activity className="size-3.5" aria-hidden="true" />,
  promo: <TicketPercent className="size-3.5" aria-hidden="true" />,
};

type RecoveryDayCardProps = {
  dayData: RecoveryDay;
  className?: string;
};

export function RecoveryDayCard({ dayData, className }: RecoveryDayCardProps) {
  const { checkedItems, toggleItem } = useRecoveryProgressStore();

  const itemIds = dayData.actionItems.map((_, idx) => getRecoveryItemId(dayData.day, idx));
  const doneCount = itemIds.filter((id) => checkedItems[id]).length;
  const isAllDone = doneCount === dayData.actionItems.length;

  return (
    <article
      className={cn(
        'relative overflow-hidden rounded-[24px] border p-5 sm:p-6 transition-colors duration-300',
        isAllDone
          ? 'border-[var(--mint)]/60 bg-gradient-to-br from-white via-[var(--mint-soft)] to-white hover:from-[var(--mint-soft)]/50 hover:to-[var(--mint-soft)]/30 shadow-[inset_0_4px_16px_rgba(16,185,129,0.18),0_4px_12px_rgba(15,23,42,0.02)]'
          : 'border-slate-100 bg-white hover:bg-slate-50/70 shadow-[inset_0_4px_16px_rgba(15,23,42,0.08),0_4px_12px_rgba(15,23,42,0.02)]',
        className,
      )}
      aria-label={`Hari ${dayData.day}: ${dayData.title}`}
    >

      {/* Header */}
      <div className="flex items-start gap-3 mb-3">
        <div
          className={cn(
            'grid size-8 shrink-0 place-items-center rounded-lg text-xs font-black shadow-sm transition-colors duration-300',
            isAllDone ? 'bg-[var(--primary)] text-white' : 'bg-[var(--mint)] text-[var(--primary-dark)]',
          )}
        >
          {isAllDone ? <Check className="size-3.5 stroke-[3px]" aria-hidden="true" /> : `H${dayData.day}`}
        </div>
        <div className="min-w-0 space-y-0.5">
          <span className="text-[9px] font-black uppercase tracking-widest text-slate-500 font-bold">
            Hari {dayData.day}
          </span>
          <h3 className="text-sm font-extrabold text-[var(--ink)] tracking-tight leading-snug">
            {dayData.title}
          </h3>
        </div>
      </div>

      <p className="text-xs text-slate-600 font-medium leading-relaxed mb-4">
        {dayData.description}
      </p>

      {/* Meta badges */}
      <div className="flex items-center flex-wrap gap-2 mb-4">
        <div className="flex items-center gap-1 rounded-full bg-slate-100/80 px-2.5 py-1 text-[9px] font-bold text-slate-500">
          <Clock className="size-3" aria-hidden="true" />
          {dayData.estimatedTime}
        </div>
        <div className="flex items-center gap-1 rounded-full bg-[var(--mint-soft)] px-2.5 py-1 text-[9px] font-bold text-[var(--primary-dark)]">
          {areaIconMap[dayData.focusAreaKey]}
          {areaLabel[dayData.focusAreaKey]}
        </div>
        <div className="ml-auto text-[9px] font-bold text-slate-500 font-semibold">
          {doneCount}/{dayData.actionItems.length} selesai
        </div>
      </div>

      {/* Checklist */}
      <ul className="space-y-2" role="list">
        {dayData.actionItems.map((item, idx) => {
          const itemId = getRecoveryItemId(dayData.day, idx);
          const isChecked = !!checkedItems[itemId];

          return (
            <li key={itemId}>
              <button
                type="button"
                onClick={() => toggleItem(itemId)}
                aria-pressed={isChecked}
                className={cn(
                  'group flex w-full cursor-pointer items-start gap-3 rounded-xl px-3 py-2 text-left text-xs font-semibold transition-all duration-200 focus-visible:ring-2 focus-visible:ring-[var(--primary)] outline-none',
                  isChecked
                    ? 'bg-[var(--mint-soft)]/60 text-[var(--primary-dark)]'
                    : 'bg-slate-50/80 text-slate-600 hover:bg-[var(--mint-soft)]/40 hover:text-[var(--primary-dark)]',
                )}
              >
                {/* Custom checkbox */}
                <span
                  className={cn(
                    'mt-0.5 grid size-4 shrink-0 place-items-center rounded-md border-2 transition-all duration-200',
                    isChecked
                      ? 'bg-[var(--primary)] border-[var(--primary)] text-white shadow-sm'
                      : 'border-slate-300 bg-white group-hover:border-[var(--primary)]/50',
                  )}
                  aria-hidden="true"
                >
                  {isChecked && <Check className="size-2.5 stroke-[3px]" />}
                </span>
                <span className={isChecked ? 'line-through opacity-70 decoration-[var(--primary)]/50' : ''}>
                  {item}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </article>
  );
}
