import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

type PageShellProps = {
  children: ReactNode;
  className?: string;
  withGradient?: boolean;
};

export function PageShell({ children, className, withGradient = false }: PageShellProps) {
  return (
    <div className={cn('min-h-screen bg-[var(--page)] text-[var(--ink)] relative', className)}>
      {withGradient && (
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
          {/* Base gradient from top */}
          <div className="absolute inset-x-0 top-0 h-[60rem] bg-[radial-gradient(circle_at_18%_18%,rgba(16,185,129,0.18),transparent_40rem),radial-gradient(circle_at_82%_10%,rgba(56,189,248,0.14),transparent_35rem)]" />
          {/* Grid pattern covering everything */}
          <div className="hero-grid-pattern absolute inset-0" />
        </div>
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
