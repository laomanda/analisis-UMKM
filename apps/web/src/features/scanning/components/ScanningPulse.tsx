import { HeartPulse } from 'lucide-react';

export function ScanningPulse() {
  return (
    <div className="relative mx-auto flex size-24 items-center justify-center">
      {/* Outer soft dotted ring */}
      <div className="absolute inset-0 animate-[spin_12s_linear_infinite] rounded-full border border-dotted border-[var(--primary)]/30" />
      
      {/* Middle pulsing ring */}
      <div className="absolute inset-2.5 rounded-full border border-dashed border-[var(--mint)]/40 animate-pulse" />

      {/* Inner glowing aura */}
      <div className="absolute inset-5 rounded-full bg-gradient-to-tr from-[var(--primary)]/5 to-[var(--mint)]/20 blur-sm animate-pulse" />

      {/* Central rounded-2xl brand box */}
      <div className="relative flex size-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-[var(--primary)] to-[var(--mint)] text-white shadow-[0_8px_20px_-4px_rgba(16,185,129,0.3)]">
        <HeartPulse className="size-6 animate-pulse" aria-hidden="true" />
      </div>
    </div>
  );
}
