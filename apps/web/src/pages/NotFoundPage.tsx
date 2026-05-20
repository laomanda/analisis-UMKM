import { Link } from 'react-router-dom';
import { EmptyState } from '../components/common/EmptyState';
import { PageShell } from '../components/layout/PageShell';
import { buttonVariants } from '../components/ui/button';

export default function NotFoundPage() {
  return (
    <PageShell className="grid place-items-center px-4 py-10">
      <EmptyState
        title="Halaman tidak ditemukan"
        description="Alamat yang kamu buka belum tersedia di WarasUsaha."
        action={
          <Link to="/" className={buttonVariants()}>
            Kembali ke Beranda
          </Link>
        }
      />
    </PageShell>
  );
}
