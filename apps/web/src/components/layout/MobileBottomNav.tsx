import { BarChart3, ClipboardCheck, History, Home } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { cn } from '../../lib/cn';

const items = [
  { label: 'Beranda', to: '/', icon: Home },
  { label: 'Cek', to: '/checkup', icon: ClipboardCheck },
  { label: 'Progress', to: '/progress/demo', icon: BarChart3 },
  { label: 'Riwayat', to: '/history', icon: History },
];

export function MobileBottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border)] bg-white/95 px-2 py-2 backdrop-blur md:hidden" aria-label="Navigasi bawah">
      <div className="mx-auto grid max-w-md grid-cols-4 gap-1">
        {items.map(({ label, to, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                'flex min-h-14 flex-col items-center justify-center gap-1 rounded-[16px] text-xs font-semibold text-slate-500 transition',
                isActive && 'bg-[var(--mint)] text-[var(--primary-dark)]',
              )
            }
          >
            <Icon className="size-5" aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
