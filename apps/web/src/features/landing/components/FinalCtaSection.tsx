import { ArrowRight, CheckCircle2, ClipboardCheck, Store } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../../../components/ui/button';

const reassurancePoints = [
  { icon: <ClipboardCheck className="size-5" aria-hidden="true" />, text: 'Tidak perlu laporan rumit' },
  { icon: <Store className="size-5" aria-hidden="true" />, text: 'Cocok untuk usaha kecil' },
  { icon: <CheckCircle2 className="size-5" aria-hidden="true" />, text: 'Dapat arahan yang jelas' },
];

export function FinalCtaSection() {
  return (
    <section id="mulai" className="relative py-16 sm:py-24 scroll-mt-28">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-[var(--primary-dark)] via-emerald-700 to-[var(--primary)] text-white px-6 py-16 sm:px-12 sm:py-20 shadow-2xl">
          
          {/* Decorative Blobs */}
          <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-white opacity-10 blur-3xl rounded-full pointer-events-none" aria-hidden="true" />
          <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-64 h-64 bg-emerald-300 opacity-20 blur-3xl rounded-full pointer-events-none" aria-hidden="true" />

          {/* Grid pattern overlay (optional soft texture) */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LCAyNTUsIDI1NSwgMC4wNSkiLz48L3N2Zz4=')] opacity-50 pointer-events-none" aria-hidden="true" />

          <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto space-y-8">
            
            {/* Eyebrow */}
            <div className="bg-white/20 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full backdrop-blur-md border border-white/20">
              Mulai sekarang
            </div>

            {/* Typography */}
            <div className="space-y-4">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                Siap tahu kondisi usahamu?
              </h2>
              <p className="text-lg text-emerald-50/90 leading-relaxed max-w-2xl mx-auto">
                Mulai dari jawaban sederhana. WarasUsaha akan membantu kamu melihat skor usaha, menemukan titik bocor, dan memberi langkah pertama yang bisa dijalankan.
              </p>
            </div>

            {/* Reassurance Chips */}
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 pt-2">
              {reassurancePoints.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-sm font-medium text-emerald-50 bg-white/10 px-4 py-2 rounded-full border border-white/10 backdrop-blur-sm">
                  {item.icon}
                  <span>{item.text}</span>
                </div>
              ))}
            </div>

            {/* CTA Actions */}
            <div className="pt-6 flex flex-col items-center gap-4">
              <Link to="/checkup" className="w-full sm:w-auto">
                <Button size="lg" className="rounded-full shadow-xl shadow-emerald-900/20 gap-2 group w-full bg-white !text-[var(--primary-dark)] hover:bg-emerald-50 border-none h-16 px-8 text-lg hover:-translate-y-1 transition-transform">
                  Cek Usaha Saya
                  <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Button>
              </Link>
              <span className="text-sm text-emerald-100 font-medium">
                100% Gratis & Tanpa Daftar. Isi perkiraan saja.
              </span>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
