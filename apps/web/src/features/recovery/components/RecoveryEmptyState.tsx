import { Link } from 'react-router-dom';
import { ClipboardX, ArrowRight } from 'lucide-react';

export function RecoveryEmptyState() {
  return (
    <main className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="mx-auto max-w-sm text-center space-y-5 animate-in fade-in zoom-in-95 duration-500">
        {/* Icon */}
        <div className="mx-auto grid size-16 place-items-center rounded-2xl bg-[var(--mint)] text-[var(--primary-dark)]">
          <ClipboardX className="size-8" aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <h1 className="text-xl font-extrabold text-[var(--ink)] tracking-tight">
            Belum ada rencana pulih
          </h1>
          <p className="text-sm text-slate-600 font-medium leading-relaxed">
            Isi check-up usaha dulu agar WarasUsaha bisa membuat rencana pulih yang sesuai kondisi usahamu.
          </p>
        </div>

        <Link
          to="/checkup"
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[var(--primary)] px-6 py-3 text-sm font-bold text-white shadow-[0_4px_14px_rgba(16,185,129,0.25)] hover:bg-[var(--primary-dark)] transition-all focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 outline-none"
        >
          Mulai Cek Usaha
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </main>
  );
}
