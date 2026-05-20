import { EmptyState } from '../components/common/EmptyState';
import { PageShell } from '../components/layout/PageShell';

export default function HistoryPage() {
  return (
    <PageShell className="px-4 py-10">
      <main className="mx-auto max-w-2xl">
        <EmptyState title="Riwayat scan belum tersedia" description="Riwayat scan dan mini report usaha akan tampil di sini setelah flow check-up dibuat." />
      </main>
    </PageShell>
  );
}
