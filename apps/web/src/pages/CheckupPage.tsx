import React, { useEffect } from 'react';
import { PageShell } from '../components/layout/PageShell';
import { Navbar } from '../components/layout/Navbar';
import { CheckupWizard } from '../features/checkup/components/CheckupWizard';
import { Clock, ShieldCheck, UserCheck, Stethoscope } from 'lucide-react';

export default function CheckupPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <PageShell withGradient>
      <Navbar />

      <main className="flex-1 pt-6 sm:pt-8 pb-20 px-4 sm:px-6 lg:px-8 mx-auto w-full max-w-6xl">

        {/* ── Page Header ── */}
        <div className="mb-8 sm:mb-10">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">

            {/* Left: eyebrow + title + desc */}
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-[var(--mint)] px-4 py-1.5 text-xs font-bold text-[var(--primary-dark)]">
                <Stethoscope className="size-3.5" aria-hidden="true" />
                Cek Usaha
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[var(--ink)] tracking-tight leading-tight">
                Jawab ringan,<br className="hidden sm:block" /> hasilnya lebih terarah.
              </h1>
              <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed max-w-xl">
                Isi kondisi usaha kamu dengan perkiraan sederhana. WarasUsaha akan bantu membaca bagian mana yang perlu diperhatikan.
              </p>

              {/* Mobile info chips */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1 lg:hidden">
                <InfoChip icon={<UserCheck className="size-3.5 text-[var(--primary)]" />} label="Tanpa login di awal" />
                <InfoChip icon={<ShieldCheck className="size-3.5 text-[var(--primary)]" />} label="Isi perkiraan saja" />
                <InfoChip icon={<Clock className="size-3.5 text-[var(--primary)]" />} label="Sekitar 5 menit" />
              </div>
            </div>

            {/* Right: floating info card (desktop only) */}
            <div className="hidden lg:block shrink-0">
              <div 
                className="relative overflow-hidden rounded-[24px] bg-white/80 backdrop-blur-sm p-6 w-[240px]"
                style={{
                  boxShadow: '0 4px 24px rgba(15,23,42,0.06), inset 0 3px 8px rgba(15,23,42,0.04)'
                }}
              >
                {/* Soft decorative glow */}
                <div className="absolute -top-8 -right-8 size-24 rounded-full bg-[var(--primary)]/10 blur-2xl pointer-events-none" aria-hidden="true" />
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Estimasi Waktu</p>
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <div className="grid size-8 place-items-center rounded-xl bg-[var(--mint)] shrink-0">
                      <Clock className="size-4 text-[var(--primary-dark)]" />
                    </div>
                    <span className="text-sm font-semibold text-[var(--ink)]">Sekitar 5 menit</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="grid size-8 place-items-center rounded-xl bg-[var(--mint)] shrink-0">
                      <UserCheck className="size-4 text-[var(--primary-dark)]" />
                    </div>
                    <span className="text-sm font-semibold text-[var(--ink)]">Tanpa login di awal</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="grid size-8 place-items-center rounded-xl bg-[var(--mint)] shrink-0">
                      <ShieldCheck className="size-4 text-[var(--primary-dark)]" />
                    </div>
                    <span className="text-sm font-semibold text-[var(--ink)]">Jawaban boleh perkiraan</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* ── Wizard Panel ── */}
        <CheckupWizard />

      </main>
    </PageShell>
  );
}

function InfoChip({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--ink)] bg-white/70 backdrop-blur-sm px-3 py-1.5 rounded-full border border-slate-200/60 shadow-sm">
      {icon}
      <span>{label}</span>
    </div>
  );
}
