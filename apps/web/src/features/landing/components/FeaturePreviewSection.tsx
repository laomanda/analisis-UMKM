import { Activity, AlertTriangle, CalendarDays, ClipboardCheck, History, Sunrise } from 'lucide-react';
import { SectionHeader } from '../../../components/common/SectionHeader';
import { FeatureCard } from './FeatureCard';

const features = [
  {
    title: 'Cek Usaha 5 Menit',
    description: 'Jawab pertanyaan sederhana tentang uang, stok, pelanggan, jualan, dan promo.',
    icon: <ClipboardCheck className="size-6" aria-hidden="true" />,
    accent: 'green' as const,
  },
  {
    title: 'Skor Usaha',
    description: 'Lihat nilai kondisi usaha dari 0 sampai 100 dengan status yang mudah dipahami.',
    icon: <Activity className="size-6" aria-hidden="true" />,
    accent: 'sky' as const,
  },
  {
    title: '3 Titik Bocor',
    description: 'Temukan bagian usaha yang paling perlu diperbaiki dulu, bukan menebak-nebak.',
    icon: <AlertTriangle className="size-6" aria-hidden="true" />,
    accent: 'amber' as const,
  },
  {
    title: 'Langkah Besok Pagi',
    description: 'Dapatkan satu langkah praktis yang bisa langsung dilakukan tanpa alat rumit.',
    icon: <Sunrise className="size-6" aria-hidden="true" />,
    accent: 'orange' as const,
  },
  {
    title: 'Rencana Pulih 7 Hari',
    description: 'Ikuti langkah kecil harian agar usaha pelan-pelan lebih rapi dan sehat.',
    icon: <CalendarDays className="size-6" aria-hidden="true" />,
    accent: 'green' as const,
  },
  {
    title: 'Scan Ulang & Riwayat',
    description: 'Cek ulang usaha setelah menjalankan perbaikan dan lihat perkembangan skornya.',
    icon: <History className="size-6" aria-hidden="true" />,
    accent: 'sky' as const,
  },
];

export function FeaturePreviewSection() {
  return (
    <section id="fitur" className="relative py-16 sm:py-24 scroll-mt-28">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          align="center"
          eyebrow="Fitur utama"
          title="Yang kamu dapat dari WarasUsaha."
          className="mb-12"
          description="Bukan cuma skor. WarasUsaha membantu kamu melihat masalah utama, menjalankan perbaikan, dan mengecek perubahan usaha dari waktu ke waktu."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, idx) => (
            <FeatureCard 
              key={idx} 
              {...feature} 
              className="reveal-up" 
              style={{ animationDelay: `${idx * 100}ms` }} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}
