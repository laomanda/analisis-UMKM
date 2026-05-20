import { ArrowRight, Layout, Puzzle, Sparkles } from 'lucide-react';
import { useCallback, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { buttonVariants } from '../ui/button';

const navLinks = [
  { label: 'Fitur', hash: '#fitur', icon: Sparkles },
  { label: 'Cara Kerja', hash: '#cara-kerja', icon: Puzzle },
  { label: 'Contoh Hasil', hash: '#contoh-hasil', icon: Layout },
];

export function Navbar() {
  const location = useLocation();

  const scrollToHash = useCallback((hash: string, behavior: ScrollBehavior = 'smooth') => {
    const sectionId = decodeURIComponent(hash.replace('#', ''));
    const target = document.getElementById(sectionId);

    target?.scrollIntoView({ behavior, block: 'start' });
  }, []);

  useEffect(() => {
    if (location.pathname !== '/' || !location.hash) {
      return;
    }

    const scrollTimeout = window.setTimeout(() => {
      scrollToHash(location.hash);
    }, 0);

    return () => window.clearTimeout(scrollTimeout);
  }, [location.hash, location.pathname, scrollToHash]);

  return (
    <header className="sticky top-0 z-30 px-3 pt-3">
      <nav
        className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-3 rounded-[24px] border border-white/75 bg-white/[0.82] px-3 shadow-[0_12px_36px_rgba(15,23,42,0.07)] backdrop-blur-xl sm:h-20 sm:px-5 lg:px-6"
        aria-label="Navigasi utama"
      >
        <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="WarasUsaha beranda">
          <span className="grid size-10 shrink-0 place-items-center rounded-[14px] bg-[linear-gradient(145deg,#ffffff,var(--mint))] shadow-[0_8px_24px_rgba(15,23,42,0.08)] ring-1 ring-white sm:size-11">
            <img src="/favicon.webp" alt="Logo WarasUsaha" className="size-7 object-contain sm:size-8" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-base font-bold leading-tight text-[var(--ink)] sm:text-lg">WarasUsaha</span>
            <span className="hidden text-xs font-semibold text-slate-500 sm:block">Untuk UMKM</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.hash}
              to={{ pathname: '/', hash: link.hash }}
              onClick={() => {
                if (location.pathname === '/' && location.hash === link.hash) {
                  window.setTimeout(() => scrollToHash(link.hash), 0);
                }
              }}
              className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-[var(--mint)] hover:text-[var(--primary-dark)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/50"
            >
              <link.icon className="size-4 opacity-70" aria-hidden="true" />
              {link.label}
            </Link>
          ))}
        </div>

        <Link
          to="/checkup"
          className={buttonVariants({
            size: 'sm',
            className:
              'flex shrink-0 items-center gap-2 bg-[linear-gradient(135deg,var(--primary),var(--primary-dark))] px-4 !text-white shadow-[0_10px_28px_rgba(16,185,129,0.28)] hover:-translate-y-0.5 sm:px-5',
          })}
        >
          <span className="sm:hidden text-xs">Cek Usaha</span>
          <span className="hidden sm:inline">Cek Usaha Saya</span>
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </nav>
    </header>
  );
}
