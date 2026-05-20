import { AlertTriangle } from 'lucide-react';

export type SubmitErrorKind = 'validation' | 'network' | 'server';

type SubmitErrorAlertProps = {
  kind: SubmitErrorKind;
  message?: string;
};

const fallbackMessages: Record<SubmitErrorKind, string> = {
  validation: 'Ada jawaban yang perlu diperbaiki. Cek lagi bagian yang ditandai.',
  network: 'Belum bisa menghubungi server. Pastikan API berjalan, lalu coba lagi.',
  server: 'Server sedang bermasalah. Coba lagi sebentar lagi.',
};

export function SubmitErrorAlert({ kind, message }: SubmitErrorAlertProps) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-red-500/20 bg-[var(--red-soft)] px-4 py-3 text-red-700">
      <AlertTriangle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
      <p className="text-sm font-semibold leading-relaxed">
        {message ?? fallbackMessages[kind]}
      </p>
    </div>
  );
}
