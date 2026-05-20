import { useEffect, useRef, useState } from 'react';
import { cn } from '../../../lib/cn';

export function ProblemFlowLines() {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const paths = [
    "M 125 0 C 125 45, 360 75, 500 150", // Card 1
    "M 375 0 C 390 45, 455 90, 500 150",  // Card 2
    "M 625 0 C 610 45, 545 90, 500 150",  // Card 3
    "M 875 0 C 875 45, 640 75, 500 150" // Card 4
  ];

  return (
    <div 
      ref={containerRef}
      className="pointer-events-none relative hidden size-full lg:block"
      aria-hidden="true"
    >
      <svg 
        viewBox="0 0 1000 160" 
        className="size-full overflow-visible" 
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id="flow-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(16, 185, 129, 0.65)" />
            <stop offset="100%" stopColor="rgba(56, 189, 248, 0.65)" />
          </linearGradient>
        </defs>

        {paths.map((d, i) => (
          <g key={i}>
            {/* Subtle glow */}
            <path
              d={d}
              stroke="url(#flow-gradient)"
              strokeWidth="6"
              strokeLinecap="round"
              className={cn("problem-flow-line opacity-20 blur-sm", isVisible && "is-visible")}
              style={{ transitionDelay: `${i * 150}ms` }}
            />
            {/* Main line */}
            <path
              d={d}
              stroke="url(#flow-gradient)"
              strokeWidth="2.5"
              strokeLinecap="round"
              className={cn("problem-flow-line", isVisible && "is-visible")}
              style={{ transitionDelay: `${i * 150}ms` }}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
