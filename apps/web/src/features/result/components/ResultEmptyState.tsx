import { Link } from 'react-router-dom';
import { Button } from '../../../components/ui/button';
import { ClipboardCheck } from 'lucide-react';

export function ResultEmptyState() {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 px-4 animate-in fade-in duration-500">
      {/* Decorative icon */}
      <div className="relative mb-8">
        <div className="absolute inset-0 rounded-full bg-[var(--mint)] blur-2xl opacity-40" aria-hidden="true" />
        <div className="relative grid size-24 place-items-center rounded-full bg-gradient-to-br from-[var(--mint)] to-[var(--mint-soft)] ring-1 ring-[var(--border)]">
          <ClipboardCheck className="size-10 text-[var(--primary-dark)]" aria-hidden="true" />
        </div>
      </div>

      <h1 className="text-2xl sm:text-3xl font-bold text-[var(--ink)] mb-3">
        Belum ada hasil scan
      </h1>
      <p className="text-slate-600 font-medium mb-10 max-w-sm leading-relaxed">
        Isi check-up usaha dulu agar WarasUsaha bisa membaca kondisi usaha kamu.
      </p>

      <Link to="/checkup">
        <Button size="lg" className="shadow-lg hover:-translate-y-0.5 px-8">
          Mulai Cek Usaha
        </Button>
      </Link>
    </div>
  );
}
