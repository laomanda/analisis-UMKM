import { ArrowRight, Gauge, MousePointerClick, Rocket } from 'lucide-react';
import { SectionHeader } from '../../../components/common/SectionHeader';
import { StepCard } from './StepCard';
import { Link } from 'react-router-dom';
import { buttonVariants } from '../../../components/ui/button';

const steps = [
  {
    number: '01',
    label: 'Langkah 1',
    title: 'Jawab pertanyaan singkat',
    description: 'Isi kondisi usaha dengan pilihan sederhana. Perkiraan saja cukup, tidak perlu laporan rumit.',
    icon: <MousePointerClick className="size-7" aria-hidden="true" />,
  },
  {
    number: '02',
    label: 'Langkah 2',
    title: 'Lihat skor dan titik bocor',
    description: 'WarasUsaha menampilkan skor usaha, status, dan 3 bagian yang paling perlu diperhatikan.',
    icon: <Gauge className="size-7" aria-hidden="true" />,
  },
  {
    number: '03',
    label: 'Langkah 3',
    title: 'Jalankan rencana pulih',
    description: 'Ikuti langkah 7 hari, centang progress, lalu scan ulang untuk melihat perubahan.',
    icon: <Rocket className="size-7" aria-hidden="true" />,
  },
];

export function HowItWorksSection() {
  return (
    <section id="cara-kerja" className="relative overflow-hidden py-16 sm:py-24 scroll-mt-28">
      {/* Soft mint tinted background */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[var(--mint)]/50 via-white/80 to-[var(--page)]" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
        <SectionHeader
          align="center"
          eyebrow="Cara kerja"
          title="Cara kerjanya simpel."
          description="Jawab beberapa pertanyaan ringan, biarkan sistem membaca kondisi usaha, lalu dapatkan langkah perbaikan yang bisa langsung dijalankan."
        />

        <div className="relative">
          {/* Decorative gradient connector line for desktop */}
          <div className="pointer-events-none absolute top-16 left-[15%] right-[15%] hidden items-center lg:flex" aria-hidden="true">
            <div className="h-0.5 w-full rounded-full bg-gradient-to-r from-[var(--primary)]/30 via-[var(--sky)]/25 to-[var(--primary)]/30" />
          </div>

          <div className="relative z-10 grid gap-6 md:grid-cols-3">
            {steps.map((step, idx) => (
              <StepCard key={idx} {...step} className="reveal-up" style={{ animationDelay: `${idx * 150}ms` }} />
            ))}
          </div>
        </div>

        {/* Compact CTA */}
        <div className="reveal-up flex flex-col items-center justify-center gap-4 pt-4" style={{ animationDelay: '500ms' }}>
          <p className="text-lg font-semibold text-[var(--ink)]">Siap lihat kondisi usahamu?</p>
          <Link
            to="/checkup"
            className={buttonVariants({
              size: 'lg',
              className:
                'px-8 !text-white bg-[linear-gradient(135deg,var(--primary),var(--primary-dark))] shadow-[0_12px_28px_rgba(16,185,129,0.25)] hover:-translate-y-0.5',
            })}
          >
            Mulai Cek Usaha
            <ArrowRight className="size-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
