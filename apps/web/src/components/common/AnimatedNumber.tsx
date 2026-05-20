import { useEffect, useState } from 'react';

type AnimatedNumberProps = {
  value: number;
  duration?: number; // duration in ms
  formatter?: (val: number) => string;
};

export function AnimatedNumber({
  value,
  duration = 1000,
  formatter = (v) => String(Math.round(v)),
}: AnimatedNumberProps) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing function: easeOutQuad
      const easeOutQuad = (t: number) => t * (2 - t);
      const easedProgress = easeOutQuad(progress);

      setCurrent(easedProgress * value);

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      } else {
        setCurrent(value); // ensure absolute precision at the end
      }
    };

    animationFrameId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [value, duration]);

  return <>{formatter(current)}</>;
}
