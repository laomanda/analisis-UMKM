import { Boxes, CircleDollarSign, Lightbulb, TicketPercent, UserMinus } from 'lucide-react';
import { SectionHeader } from '../../../components/common/SectionHeader';
import { ProblemCard } from './ProblemCard';
import { ProblemFlowLines } from './ProblemFlowLines';
import { Badge } from '../../../components/ui/badge';

const problems = [
  {
    title: 'Uang cepat habis',
    description: 'Omzet terlihat ada, tapi sisa uangnya tidak jelas karena biaya dan uang pribadi masih bercampur.',
    icon: <CircleDollarSign className="size-6" aria-hidden="true" />,
    accent: 'amber' as const,
    badge: 'Sering terjadi',
  },
  {
    title: 'Stok lama numpuk',
    description: 'Produk yang susah laku menahan modal dan bikin ruang usaha terasa penuh.',
    icon: <Boxes className="size-6" aria-hidden="true" />,
    accent: 'red' as const,
    badge: 'Perlu dicek',
  },
  {
    title: 'Promo ramai, untung tipis',
    description: 'Diskon bisa menarik pembeli, tapi kalau terlalu sering, untung bisa makin kecil.',
    icon: <TicketPercent className="size-6" aria-hidden="true" />,
    accent: 'orange' as const,
    badge: 'Sering terjadi',
  },
  {
    title: 'Pelanggan mulai hilang',
    description: 'Komplain kecil atau pelanggan lama yang jarang balik sering terlambat disadari.',
    icon: <UserMinus className="size-6" aria-hidden="true" />,
    accent: 'sky' as const,
    badge: 'Perlu dicek',
  },
];

export function ProblemSection() {
  return (
    <section id="masalah" className="relative py-16 sm:py-24 scroll-mt-28">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          align="center"
          eyebrow="Kenali masalahnya"
          title="Jualan ramai belum tentu usaha sehat."
          className="mb-10 lg:mb-12"
          description="Banyak pelaku UMKM merasa usahanya baik-baik saja karena pesanan masih masuk. Padahal, uang, stok, promo, atau pelanggan bisa saja sedang bocor pelan-pelan."
        />

        <div className="relative z-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((prob, idx) => (
            <ProblemCard key={idx} {...prob} className="reveal-up" style={{ animationDelay: `${idx * 100}ms` }} />
          ))}
        </div>

        {/* Dedicated Connector Area for Desktop */}
        <div className="relative mx-auto hidden h-28 max-w-5xl lg:block xl:h-32">
          <ProblemFlowLines />
        </div>

        {/* Insight Box — The Target of the Flow */}
        <div className="reveal-up relative z-10 mt-8 flex justify-center lg:mt-0" style={{ animationDelay: '500ms' }}>
          <div className="mx-auto max-w-4xl rounded-[28px] border border-[var(--primary)]/15 bg-gradient-to-br from-[var(--mint-soft)] via-white to-white p-6 shadow-md sm:p-8 md:p-10">
            <div className="mb-6 flex flex-col items-center text-center sm:items-start sm:text-left">
              <Badge variant="sehat" className="mb-3 px-3 py-1 text-xs font-bold uppercase tracking-wider">
                Inti Masalah
              </Badge>
              <h4 className="text-xl font-bold text-[var(--primary-dark)] sm:text-2xl">
                Bukan karena tidak peduli.
              </h4>
            </div>

            <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start sm:gap-8">
              <div className="grid size-16 shrink-0 place-items-center rounded-[20px] bg-white text-[var(--primary-dark)] shadow-sm ring-1 ring-[var(--border)]">
                <Lightbulb className="size-8" aria-hidden="true" />
              </div>
              <p className="text-center text-base font-medium leading-relaxed text-[var(--primary-dark)] sm:text-left sm:text-lg">
                Masalahnya bukan karena pelaku usaha tidak peduli. Seringnya, mereka hanya belum punya cara sederhana untuk melihat bagian mana yang perlu diperbaiki dulu.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
