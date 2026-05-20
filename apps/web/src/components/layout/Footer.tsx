import { Link } from 'react-router-dom';
import { ClipboardCheck, Heart, Layout, Pencil, Puzzle, Rocket, ShieldCheck, Sparkles } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="relative mt-16 sm:mt-24 w-full overflow-hidden">
      {/* 
          TRANSISI WAVE UTAMA 
          Menghilangkan efek datar dengan menjadikan Wave sebagai pembuka area footer.
          Leading-none dan block digunakan untuk memastikan tidak ada gap pixel antara SVG dan body footer.
      */}
      <div className="w-full pointer-events-none select-none leading-[0]" aria-hidden="true">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="relative block w-full h-[70px] sm:h-[100px] lg:h-[120px]"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Lapisan halus transisi (Mint Soft) */}
          <path
            d="M0,30 C240,100 480,0 720,50 C960,100 1200,20 1440,60 L1440,120 L0,120 Z"
            fill="#DCFCE7"
            fillOpacity="0.3"
          />
          {/* Lapisan Utama yang menyatu langsung dengan Body Footer (Deep Green) */}
          <path
            d="M0,65 C200,110 450,20 720,80 C990,140 1240,50 1440,75 L1440,120 L0,120 Z"
            fill="#047857"
          />
        </svg>
      </div>

      {/* 
          BODY FOOTER 
          Menggunakan warna solid yang sama dengan titik akhir wave untuk efek menyatu (seamless).
          Gradient dimulai dari warna yang sama dengan fill SVG utama.
      */}
      <div className="bg-gradient-to-b from-[#047857] to-[#036348] text-white">
        <div className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 lg:px-8 lg:pt-10 lg:pb-14">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-4 lg:gap-16">
            
            {/* Brand Column */}
            <div className="md:col-span-1 space-y-6">
              <div className="flex items-center gap-3">
                <div className="bg-white p-1.5 rounded-xl shadow-lg ring-4 ring-white/10">
                  <img src="/favicon.webp" alt="" aria-hidden="true" className="size-6 object-contain" />
                </div>
                <p className="font-bold text-white text-xl tracking-tight">WarasUsaha</p>
              </div>
              <p className="text-sm text-emerald-50/70 leading-relaxed max-w-xs">
                Check-up usaha sederhana untuk membantu UMKM melihat kondisi usaha, menemukan titik bocor, dan menjalankan langkah perbaikan.
              </p>
            </div>
            
            {/* Produk Column */}
            <div>
              <h3 className="font-bold text-white mb-6 text-[11px] uppercase tracking-[0.2em] opacity-60">Produk</h3>
              <ul className="space-y-4 text-sm">
                <li>
                  <a href="#fitur" className="group flex items-center gap-2.5 text-white/80 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 rounded">
                    <Sparkles className="size-4 text-emerald-300 opacity-50 transition-all group-hover:scale-110 group-hover:opacity-100" aria-hidden="true" />
                    <span className="group-hover:translate-x-1 transition-transform">Fitur</span>
                  </a>
                </li>
                <li>
                  <a href="#cara-kerja" className="group flex items-center gap-2.5 text-white/80 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 rounded">
                    <Puzzle className="size-4 text-emerald-300 opacity-50 transition-all group-hover:scale-110 group-hover:opacity-100" aria-hidden="true" />
                    <span className="group-hover:translate-x-1 transition-transform">Cara Kerja</span>
                  </a>
                </li>
                <li>
                  <a href="#contoh-hasil" className="group flex items-center gap-2.5 text-white/80 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 rounded">
                    <Layout className="size-4 text-emerald-300 opacity-50 transition-all group-hover:scale-110 group-hover:opacity-100" aria-hidden="true" />
                    <span className="group-hover:translate-x-1 transition-transform">Contoh Hasil</span>
                  </a>
                </li>
              </ul>
            </div>
            
            {/* Mulai Column */}
            <div>
              <h3 className="font-bold text-white mb-6 text-[11px] uppercase tracking-[0.2em] opacity-60">Mulai</h3>
              <ul className="space-y-4 text-sm">
                <li>
                  <Link to="/checkup" className="group flex items-center gap-2.5 text-white/80 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 rounded">
                    <Rocket className="size-4 text-emerald-300 opacity-50 transition-all group-hover:scale-110 group-hover:opacity-100" aria-hidden="true" />
                    <span className="group-hover:translate-x-1 transition-transform">Cek Usaha Saya</span>
                  </Link>
                </li>
                <li>
                  <a href="#contoh-hasil" className="group flex items-center gap-2.5 text-white/80 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 rounded">
                    <ClipboardCheck className="size-4 text-emerald-300 opacity-50 transition-all group-hover:scale-110 group-hover:opacity-100" aria-hidden="true" />
                    <span className="group-hover:translate-x-1 transition-transform">Lihat Contoh Hasil</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Catatan Column */}
            <div>
              <h3 className="font-bold text-white mb-6 text-[11px] uppercase tracking-[0.2em] opacity-60">Catatan</h3>
              <ul className="space-y-5 text-sm">
                <li className="flex items-center gap-3 text-white/70 hover:text-white/90 transition-colors">
                  <div className="size-5 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                    <Heart className="size-3 text-emerald-300" aria-hidden="true" />
                  </div>
                  <span>Dibuat untuk UMKM kecil</span>
                </li>
                <li className="flex items-center gap-3 text-white/70 hover:text-white/90 transition-colors">
                  <div className="size-5 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                    <Pencil className="size-3 text-emerald-300" aria-hidden="true" />
                  </div>
                  <span>Jawaban boleh perkiraan</span>
                </li>
                <li className="flex items-center gap-3 text-white/70 hover:text-white/90 transition-colors">
                  <div className="size-5 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                    <ShieldCheck className="size-3 text-emerald-300" aria-hidden="true" />
                  </div>
                  <span>100% Gratis & Tanpa Daftar</span>
                </li>
              </ul>
            </div>

          </div>
          
          {/* Copyright Bar */}
          <div className="mt-16 pt-8 border-t border-white/5 text-[13px] text-emerald-50/40 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="font-medium">© {currentYear} WarasUsaha. Dibuat untuk membantu UMKM bertumbuh lebih waras.</p>
            <div className="flex items-center gap-2 opacity-50 hover:opacity-80 transition-opacity">
              <span className="text-[10px] uppercase tracking-[0.25em] font-bold">Untuk UMKM Indonesia 🇮🇩</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
