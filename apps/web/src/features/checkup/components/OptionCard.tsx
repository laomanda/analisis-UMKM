import { ReactNode } from 'react';
import { Check } from 'lucide-react';
import { cn } from '../../../lib/cn';

type OptionCardProps = {
  label: string;
  description?: string;
  selected: boolean;
  onClick: () => void;
  type?: 'single' | 'multi';
  icon?: ReactNode;
};

export function OptionCard({ label, description, selected, onClick, type = 'single', icon }: OptionCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      role={type === 'multi' ? 'checkbox' : 'radio'}
      aria-checked={selected}
      className={cn(
        'w-full flex items-center gap-3 p-4 rounded-[16px] border-2 text-left transition-all duration-200 cursor-pointer outline-none',
        'focus-visible:ring-4 focus-visible:ring-[var(--mint)] focus-visible:border-[var(--primary)] active:scale-[0.985]',
        selected
          ? 'border-[var(--primary)] bg-[var(--mint-soft)] shadow-[0_2px_12px_rgba(34,197,94,0.12)]'
          : 'border-slate-200 bg-white hover:border-[var(--primary)]/50 hover:bg-[var(--mint)]/40 hover:-translate-y-0.5 hover:shadow-sm'
      )}
    >
      {/* Left indicator */}
      <div className={cn(
        'shrink-0 flex items-center justify-center border-2 transition-all duration-200',
        type === 'multi' ? 'w-5 h-5 rounded-[6px]' : 'w-5 h-5 rounded-full',
        selected
          ? 'border-[var(--primary)] bg-[var(--primary)] text-white'
          : 'border-slate-300 bg-white'
      )}>
        {selected && (
          type === 'multi' ? (
            <Check className="size-3 stroke-[3]" />
          ) : (
            <div className="w-2 h-2 rounded-full bg-white" />
          )
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          {icon && <span className="text-slate-500 shrink-0">{icon}</span>}
          <span className={cn(
            'font-semibold text-sm sm:text-[15px] leading-snug',
            selected ? 'text-[var(--primary-dark)]' : 'text-[var(--ink)]'
          )}>
            {label}
          </span>
        </div>
        {description && (
          <p className={cn(
            'text-[12.5px] mt-0.5 leading-relaxed',
            selected ? 'text-[var(--primary-dark)]/70' : 'text-slate-600 font-medium'
          )}>
            {description}
          </p>
        )}
      </div>

      {/* Right check icon when selected */}
      {selected && (
        <div className="shrink-0 w-6 h-6 rounded-full bg-[var(--primary)] flex items-center justify-center ml-auto">
          <Check className="size-3.5 text-white stroke-[3]" />
        </div>
      )}
    </button>
  );
}
