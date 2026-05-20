import type { CSSProperties } from 'react';
import { ArrowRight, CalendarCheck, FileText, PencilLine, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { buttonVariants } from '../../../components/ui/button';
import { HeroPreviewCard } from './HeroPreviewCard';
import { TrustChip } from './TrustChip';

const trustChips = [
  { label: 'Tanpa login di awal', icon: ShieldCheck },
  { label: 'Jawab perkiraan saja', icon: PencilLine },
  { label: 'Dapat langkah besok pagi', icon: CalendarCheck },
];

export function HeroSection() {
  return (
    <section className="relative">

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 pb-14 pt-8 sm:px-6 sm:pb-[4.5rem] sm:pt-12 md:grid-cols-[1.02fr_0.98fr] md:items-center lg:px-8 lg:pb-24 lg:pt-14">
        <div className="hero-fade-up mx-auto max-w-2xl space-y-7 text-center md:mx-0 md:text-left">
          <div className="inline-flex rounded-full border border-white/80 bg-white/[0.82] px-4 py-2 text-sm font-semibold text-[var(--primary-dark)] shadow-[0_8px_24px_rgba(15,23,42,0.05)] backdrop-blur">
            Check-up usaha pintar untuk UMKM
          </div>

          <div className="space-y-5">
            <h1 className="max-w-3xl text-4xl font-bold leading-[1.06] tracking-normal text-[var(--ink)] sm:text-5xl lg:text-[4.25rem]">
              Cek usaha kamu dalam{' '}
              <span className="relative inline-block text-[var(--primary-dark)]">
                <span className="relative z-10">5 menit.</span>
                <span className="absolute inset-x-0 bottom-1 h-3 rounded-full bg-[var(--mint-soft)] sm:bottom-2 sm:h-4" aria-hidden="true" />
              </span>
            </h1>
            <p className="mx-auto max-w-xl text-base leading-8 text-slate-600 font-medium sm:text-lg md:mx-0">
              Temukan titik bocor, pahami kondisi usaha, dan dapatkan langkah perbaikan yang bisa dijalankan besok pagi.
            </p>
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                to="/checkup"
                className={buttonVariants({
                  size: 'lg',
                  className:
                    'w-full bg-[linear-gradient(135deg,var(--primary),var(--primary-dark))] px-8 !text-white shadow-[0_14px_34px_rgba(16,185,129,0.28)] hover:-translate-y-0.5 sm:w-auto',
                })}
              >
                Cek Usaha Saya
                <ArrowRight className="size-5" aria-hidden="true" />
              </Link>
              <a href="#contoh-hasil" className={buttonVariants({ variant: 'outline', size: 'lg', className: 'w-full bg-white/[0.88] hover:-translate-y-0.5 sm:w-auto hover:bg-[var(--mint)] hover:border-[var(--primary)]/30 hover:text-[var(--primary-dark)]' })}>
                <FileText className="size-5" aria-hidden="true" />
                Lihat Contoh Hasil
              </a>
            </div>

            <div className="space-y-4">
              <p className="text-sm font-semibold text-slate-600">Tanpa login di awal. Isi perkiraan saja.</p>

              <div className="flex flex-wrap justify-center gap-2.5 md:justify-start">
                {trustChips.map(({ label, icon: Icon }, index) => (
                  <TrustChip key={label} icon={<Icon className="size-3.5" aria-hidden="true" />} className="hero-fade-up" style={{ animationDelay: `${180 + index * 70}ms` } as CSSProperties}>
                    {label}
                  </TrustChip>
                ))}
              </div>
            </div>
          </div>

          <p className="text-sm font-semibold leading-6 text-slate-600">
            Cocok untuk warung kecil, reseller, toko rumahan, dan usaha harian.
          </p>
        </div>

        <HeroPreviewCard />
      </div>
    </section>
  );
}
