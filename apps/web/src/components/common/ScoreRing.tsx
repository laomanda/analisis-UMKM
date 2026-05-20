import { useEffect, useState } from 'react';
import { cn } from '../../lib/cn';
import { AnimatedNumber } from './AnimatedNumber';

type ScoreRingProps = {
  score: number;
  maxScore?: number;
  status?: 'sehat' | 'waspada' | 'kritis' | 'bahaya' | 'aman' | string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
};

const statusColors: Record<string, string> = {
  sehat: 'var(--primary)',
  aman: 'var(--primary)',
  waspada: 'var(--amber)',
  kritis: 'var(--orange)',
  bahaya: 'var(--red)',
};

const sizeClasses = {
  sm: 'size-24 text-2xl',
  md: 'size-32 text-4xl',
  lg: 'size-40 text-5xl',
};

export function ScoreRing({ score, maxScore = 100, status = 'sehat', size = 'md', className }: ScoreRingProps) {
  const safeScore = Math.max(0, Math.min(maxScore, score));
  const targetPercentage = maxScore > 0 ? Math.round((safeScore / maxScore) * 100) : 0;
  const color = statusColors[status] ?? statusColors.sehat;

  const [mountedPercentage, setMountedPercentage] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    let animationFrameId: number;
    const duration = 1000;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      const easeOutQuad = (t: number) => t * (2 - t);
      const easedProgress = easeOutQuad(progress);

      setMountedPercentage(easedProgress * targetPercentage);

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      } else {
        setMountedPercentage(targetPercentage);
      }
    };

    animationFrameId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [targetPercentage]);

  return (
    <div
      className={cn('grid shrink-0 place-items-center rounded-full p-2 transition-all duration-1000 ease-out', sizeClasses[size], className)}
      style={{ background: `conic-gradient(${color} ${mountedPercentage}%, var(--mint-soft) 0)` }}
      aria-label={`Skor ${safeScore} dari ${maxScore}`}
    >
      <div className="grid size-full place-items-center rounded-full bg-white text-center shadow-[inset_0_0_0_1px_var(--border)]">
        <div>
          <div className="font-bold leading-none text-[var(--ink)]">
            <AnimatedNumber value={safeScore} duration={1000} />
          </div>
          <div className="mt-1 text-xs font-semibold text-[var(--muted)]">/{maxScore}</div>
        </div>
      </div>
    </div>
  );
}
