import { useEffect, useState } from 'react';
import { cn } from '../../lib/cn';

type ProgressProps = {
  value?: number;
  className?: string;
  indicatorClassName?: string;
};

export function Progress({ value = 0, className, indicatorClassName }: ProgressProps) {
  const safeValue = Math.max(0, Math.min(100, value));
  const [mountedValue, setMountedValue] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMountedValue(safeValue);
    }, 50);
    return () => clearTimeout(timer);
  }, [safeValue]);

  return (
    <div
      className={cn('h-3 w-full overflow-hidden rounded-full bg-[var(--mint-soft)]', className)}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={safeValue}
    >
      <div
        className={cn('h-full rounded-full bg-[var(--primary)] transition-all duration-1000 ease-out', indicatorClassName)}
        style={{ width: `${mountedValue}%` }}
      />
    </div>
  );
}
