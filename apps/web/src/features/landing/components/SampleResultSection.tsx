import { ArrowRight, Boxes, CheckCircle2, CircleDollarSign, Store, Tag, Users } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Link } from 'react-router-dom';
import { SampleScoreCard } from './SampleScoreCard';
import { SampleAreaCard } from './SampleAreaCard';
import { SampleLeakCard } from './SampleLeakCard';
import { SampleTomorrowActionCard } from './SampleTomorrowActionCard';
import { MobileResultMockup } from './MobileResultMockup';

const healthAreas = [
  { icon: <CircleDollarSign className="size-4" aria-hidden="true" />, label: 'Uang', percentage: 68, status: 'waspada' as const },
  { icon: <Boxes className="size-4" aria-hidden="true" />, label: 'Stok', percentage: 54, status: 'waspada' as const },
  { icon: <Users className="size-4" aria-hidden="true" />, label: 'Pelanggan', percentage: 78, status: 'aman' as const },
  { icon: <Store className="size-4" aria-hidden="true" />, label: 'Jualan Harian', percentage: 74, status: 'waspada' as const },
  { icon: <Tag className="size-4" aria-hidden="true" />, label: 'Promo', percentage: 46, status: 'bahaya' as const },
];

const leaks = [
  {
    title: 'Promo terlalu sering',
    explanation: 'Promo membantu menarik pembeli, tapi jika terlalu sering, untung bisa makin tipis.',
    accent: 'orange' as const,
  },
  {
    title: 'Stok lama menahan modal',
    explanation: 'Produk yang susah laku bisa membuat modal tertahan dan ruang usaha penuh.',
    accent: 'red' as const,
  },
  {
    title: 'Uang belum terbaca jelas',
    explanation: 'Jika biaya dan uang pribadi masih bercampur, sisa keuntungan jadi sulit dipahami.',
    accent: 'amber' as const,
  },
];

const valueList = [
  'Skor mudah dibaca',
  'Titik bocor diprioritaskan',
  'Ada langkah pertama yang jelas',
  'Bisa scan ulang setelah perbaikan',
];

export function SampleResultSection() {
  return (
    <section id="contoh-hasil" className="relative py-16 sm:py-24 overflow-hidden scroll-mt-28">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
          
          {/* Left Side: Explanation */}
          <div className="reveal-up space-y-8">
            <div className="space-y-4 text-center lg:text-left">
              <span className="font-semibold text-[var(--primary)] uppercase tracking-wider text-sm">Contoh hasil</span>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl">
                Dari jawaban sederhana jadi arahan yang jelas.
              </h2>
              <p className="mx-auto max-w-2xl text-lg text-slate-600 font-medium lg:mx-0">
                WarasUsaha mengubah data sederhana dari usaha kamu menjadi skor, titik bocor, dan langkah perbaikan yang mudah dijalankan.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-5 shadow-sm border border-[var(--border)] max-w-md mx-auto lg:mx-0">
              <ul className="space-y-3">
                {valueList.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-[var(--ink)] text-sm font-medium">
                    <CheckCircle2 className="size-5 text-[var(--primary)] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="hidden lg:block pt-4">
              <Link to="/checkup">
                <Button size="lg" className="rounded-full shadow-lg gap-2 group">
                  Coba Cek Usaha Saya
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Side: Mockup Frame */}
          <div className="reveal-up relative w-full lg:max-w-none" style={{ animationDelay: '200ms' }}>
            <MobileResultMockup>
              {/* Header inside screen */}
              <SampleScoreCard 
                score={72} 
                status="waspada" 
                message="Usaha kamu cukup sehat, tapi ada beberapa bagian yang perlu diperhatikan agar uang dan stok tidak bocor pelan-pelan." 
              />

              {/* Area Kesehatan */}
              <div className="space-y-3 mt-5">
                <h4 className="font-bold text-[13px] uppercase tracking-wider text-slate-600 font-medium">Area Kesehatan</h4>
                <div className="space-y-2.5">
                  {healthAreas.map((area, idx) => (
                    <SampleAreaCard key={idx} {...area} />
                  ))}
                </div>
              </div>

              {/* Titik Bocor */}
              <div className="pt-6 mt-6 border-t border-[var(--border)] space-y-3">
                <h4 className="font-bold text-[13px] uppercase tracking-wider text-slate-600 font-medium">3 Titik Bocor</h4>
                <div className="space-y-2.5">
                  {leaks.map((leak, idx) => (
                    <SampleLeakCard key={idx} {...leak} />
                  ))}
                </div>
              </div>

              {/* Langkah Besok Pagi */}
              <div className="pt-6 mt-6 border-t border-[var(--border)]">
                <SampleTomorrowActionCard 
                  description="Cek promo yang sedang berjalan. Hentikan promo yang membuat untung terlalu tipis, lalu fokuskan promo hanya ke produk yang masih punya margin aman."
                  estimatedTime="30 menit"
                />
              </div>
            </MobileResultMockup>

            {/* Mobile CTA */}
            <div className="mt-10 lg:hidden flex justify-center relative z-10">
              <Link to="/checkup" className="w-full sm:w-auto">
                <Button size="lg" className="rounded-full shadow-lg gap-2 group w-full">
                  Coba Cek Usaha Saya
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Button>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
