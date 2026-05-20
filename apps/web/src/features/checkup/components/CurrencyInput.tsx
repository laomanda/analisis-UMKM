import { ChangeEvent } from 'react';
import { Input } from '../../../components/ui/input';
import { cn } from '../../../lib/cn';

type CurrencyInputProps = {
  value: number | undefined;
  onChange: (value: number | undefined) => void;
  placeholder?: string;
  className?: string;
};

export function CurrencyInput({ value, onChange, placeholder = '0', className }: CurrencyInputProps) {
  // Format number to string with local thousand separator
  const formattedValue = value !== undefined ? new Intl.NumberFormat('id-ID').format(value) : '';

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    // Remove non-numeric characters
    const numericString = rawValue.replace(/[^0-9]/g, '');
    
    if (numericString === '') {
      onChange(undefined);
    } else {
      onChange(parseInt(numericString, 10));
    }
  };

  return (
    <div className="relative group">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <span className="text-[var(--muted)] font-semibold transition-colors group-focus-within:text-[var(--primary-dark)]">Rp</span>
      </div>
      <Input
        type="text"
        inputMode="numeric"
        value={formattedValue}
        onChange={handleChange}
        placeholder={placeholder}
        className={cn('pl-11 h-[52px] text-base font-medium rounded-xl border-slate-200/80 transition-all focus-visible:ring-4 focus-visible:ring-[var(--mint)] focus-visible:border-[var(--primary)]', className)}
      />
    </div>
  );
}
