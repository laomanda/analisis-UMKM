import { useState, type RefObject } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { downloadAuditCardAsPng } from '../utils/downloadAuditImage';

type DownloadAuditButtonProps = {
  targetRef: RefObject<HTMLDivElement>;
  filename: string;
  disabled?: boolean;
};

export function DownloadAuditButton({ targetRef, filename, disabled }: DownloadAuditButtonProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);

  const handleDownload = async () => {
    if (disabled || isDownloading) {
      return;
    }

    setIsDownloading(true);
    setMessage(null);
    setIsError(false);

    try {
      await downloadAuditCardAsPng(targetRef.current, filename);
      setMessage('Gambar berhasil diunduh.');
    } catch (error) {
      console.warn('Failed to download audit card image', error);
      setIsError(true);
      setMessage(
        error instanceof Error && error.message
          ? error.message
          : 'Gagal membuat gambar. Coba lagi.',
      );
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="flex-1 sm:flex-initial">
      <Button
        variant="outline"
        size="lg"
        onClick={handleDownload}
        disabled={disabled || isDownloading}
        aria-busy={isDownloading}
        className="w-full sm:w-auto gap-2 px-6"
      >
        {isDownloading ? (
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        ) : (
          <Download className="size-4" aria-hidden="true" />
        )}
        {isDownloading ? 'Menyiapkan gambar...' : 'Download Hasil Audit'}
      </Button>

      {disabled && (
        <p className="mt-2 text-xs font-medium text-slate-500">
          Hasil audit belum tersedia.
        </p>
      )}

      {message && !disabled && (
        <p
          className={`mt-2 text-xs font-semibold ${
            isError ? 'text-red-600' : 'text-[var(--primary-dark)]'
          }`}
          role={isError ? 'alert' : 'status'}
        >
          {message}
        </p>
      )}
    </div>
  );
}
