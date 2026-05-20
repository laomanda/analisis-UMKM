import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';

type MobileResultMockupProps = {
  children: ReactNode;
  className?: string;
};

export function MobileResultMockup({ children, className }: MobileResultMockupProps) {
  return (
    <div className={cn("relative mx-auto w-full max-w-[340px] sm:max-w-[380px]", className)}>
      {/* Decorative Glow Behind */}
      <div 
        className="absolute inset-0 bg-[var(--mint)]/40 blur-[80px] rounded-full opacity-70 pointer-events-none" 
        aria-hidden="true" 
      />
      
      {/* Outer Phone Frame */}
      <div className="relative rounded-[44px] bg-[#0F172A] p-2.5 sm:p-3 shadow-[0_32px_80px_rgba(15,23,42,0.2)] ring-1 ring-white/10">
        
        {/* Inner Screen */}
        <div className="relative rounded-[32px] bg-white overflow-hidden h-[600px] sm:h-[680px]">
          
          {/* Top Notch / Camera Area */}
          <div className="absolute top-0 inset-x-0 flex justify-center z-20 pointer-events-none" aria-hidden="true">
            <div className="w-28 h-6 bg-[#0F172A] rounded-b-[16px] flex items-center justify-center relative">
              <div className="w-10 h-1.5 rounded-full bg-white/10 absolute top-2" />
              <div className="w-2 h-2 rounded-full bg-black absolute right-4 top-1.5 shadow-[inset_0_1px_2px_rgba(255,255,255,0.1)]" />
            </div>
          </div>

          {/* Decorative Screen Gradient Background */}
          <div className="absolute top-0 inset-x-0 h-48 bg-gradient-to-b from-[var(--mint-soft)]/60 to-transparent pointer-events-none z-0" aria-hidden="true" />

          {/* Scrollable Screen Content */}
          <div className="h-full w-full overflow-y-auto overflow-x-hidden relative z-10 pb-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            
            {/* Minimal App Header inside screen */}
            <div className="sticky top-0 z-20 pt-8 pb-3 px-5 bg-white/80 backdrop-blur-md border-b border-[var(--border)]">
              <div className="flex flex-col items-center justify-center">
                <span className="text-[10px] font-bold tracking-widest text-[var(--muted)] uppercase">WarasUsaha</span>
                <span className="text-sm font-bold text-[var(--ink)]">Contoh Hasil Scan</span>
              </div>
            </div>

            <div className="px-4 sm:px-5">
              {children}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
