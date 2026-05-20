import { useState, type RefObject } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { downloadRecoveryCardAsPng } from '../utils/downloadRecoveryImage';

type DownloadRecoveryButtonProps = {
  targetRef: RefObject<HTMLDivElement>;
  filename: string;
  disabled?: boolean;
};

export function DownloadRecoveryButton({
  targetRef,
  filename,
  disabled,
}: DownloadRecoveryButtonProps) {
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
      await downloadRecoveryCardAsPng(targetRef.current, filename);
      setMessage('Rencana pulih berhasil diunduh.');
    } catch (error) {
      console.warn('Failed to download recovery plan image', error);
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
    <div className="w-full sm:w-auto">
      <button
        type="button"
        onClick={handleDownload}
        disabled={disabled || isDownloading}
        aria-busy={isDownloading}
        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-[var(--ink)] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-slate-50 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 sm:w-auto"
      >
        {isDownloading ? (
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        ) : (
          <Download className="size-4" aria-hidden="true" />
        )}
        <span>{isDownloading ? 'Menyiapkan gambar...' : 'Download Rencana Pulih'}</span>
      </button>

      {disabled && (
        <p className="mt-2 text-xs font-medium text-slate-500">
          Rencana pulih belum tersedia.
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
