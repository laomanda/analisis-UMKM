import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../../components/ui/button';
import { Sparkles, RotateCcw } from 'lucide-react';

type NextActionPanelProps = {
  checkupId?: string | null;
  downloadAction?: ReactNode;
};

export function NextActionPanel({ checkupId, downloadAction }: NextActionPanelProps) {
  const recoveryPath = `/recovery/${checkupId ?? 'demo-checkup'}`;

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-[var(--border)] bg-gradient-to-br from-white via-[var(--mint-soft)] to-[var(--mint)] p-6 sm:p-8 lg:p-10 shadow-[0_8px_32px_rgba(15,23,42,0.05)]">
      {/* Decorative */}
      <div className="absolute -top-12 -right-12 size-40 rounded-full bg-[var(--primary)]/5 blur-[50px] pointer-events-none" aria-hidden="true" />

      <div className="relative space-y-5">
        <div className="space-y-2">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--ink)]">Langkah berikutnya</h2>
          <p className="text-sm sm:text-base leading-relaxed text-slate-700 font-medium max-w-lg">
            Gunakan hasil ini untuk mulai menjalankan rencana pulih 7 hari. Fokus dulu ke titik bocor utama agar perbaikan terasa lebih ringan.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link to={recoveryPath} className="flex-1 sm:flex-initial">
            <Button size="lg" className="w-full sm:w-auto shadow-lg hover:-translate-y-0.5 gap-2 px-6">
              <Sparkles className="size-4.5" aria-hidden="true" />
              Lihat Rencana Pulih
            </Button>
          </Link>
          {downloadAction}
          <Link to="/checkup" className="flex-1 sm:flex-initial">
            <Button variant="outline" size="lg" className="w-full sm:w-auto gap-2 px-6">
              <RotateCcw className="size-4" aria-hidden="true" />
              Scan Ulang
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
