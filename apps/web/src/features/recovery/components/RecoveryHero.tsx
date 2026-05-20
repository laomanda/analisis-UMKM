import { MapPin, ClipboardList } from 'lucide-react';

type RecoveryHeroProps = {
  businessName?: string;
};

export function RecoveryHero({ businessName }: RecoveryHeroProps) {
  return (
    <header className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Eyebrow */}
      <div className="flex items-center gap-2">
        <div className="inline-flex items-center gap-2 rounded-full bg-[var(--mint)] px-4 py-1.5 text-xs font-bold text-[var(--primary-dark)] border border-[var(--mint)]">
          <MapPin className="size-3.5" aria-hidden="true" />
          Rencana Pulih
        </div>
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[var(--ink)] tracking-tight leading-tight">
          Rencana pulih 7 hari untuk usahamu
        </h1>
        <p className="text-sm sm:text-base text-slate-700 max-w-xl leading-relaxed font-medium">
          Mulai dari langkah kecil yang paling berdampak. Fokus dulu pada titik bocor utama agar perbaikan terasa lebih ringan.
        </p>
      </div>

      <div className="flex items-center flex-wrap gap-2 text-xs font-medium">
        <div className="flex items-center gap-1.5 bg-slate-100 px-2.5 py-1.5 rounded-full border border-slate-200 text-slate-700">
          <ClipboardList className="size-3.5 text-slate-500" aria-hidden="true" />
          <span>Berdasarkan hasil scan terakhir</span>
        </div>
        {businessName && (
          <div className="flex items-center gap-1.5 bg-[var(--mint-soft)] border border-[var(--mint)]/40 px-2.5 py-1.5 rounded-full text-slate-700">
            <span className="text-slate-600 font-medium">Untuk Usaha:</span>
            <span className="text-[var(--primary-dark)] font-bold">{businessName}</span>
          </div>
        )}
      </div>
    </header>
  );
}
