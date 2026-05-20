import { AREA_LABELS, type AreaKey } from '@warasusaha/shared';

export const RECOVERY_CARD_SIZE = {
  width: 1080,
  height: 1920,
} as const;

export const DEFAULT_WEEKLY_STRATEGY =
  'Jalankan langkah kecil setiap hari dan scan ulang setelah selesai.';

export const FALLBACK_RECOVERY_TIPS: Record<AreaKey, string[]> = {
  money: [
    'Catat uang masuk dan keluar setiap hari.',
    'Pisahkan uang usaha dari uang pribadi dulu.',
    'Cek ulang harga produk yang paling sering terjual.',
  ],
  stock: [
    'Pisahkan produk cepat laku dan lambat laku.',
    'Tahan restock untuk produk yang belum bergerak.',
    'Coba bundling ringan sebelum memberi diskon besar.',
  ],
  customer: [
    'Catat komplain yang paling sering muncul.',
    'Sapa kembali pelanggan lama secara sederhana.',
    'Perbaiki satu pengalaman kecil yang paling terasa.',
  ],
  dailySales: [
    'Catat hari dan jam pesanan paling ramai.',
    'Fokus dulu ke channel yang paling menghasilkan.',
    'Ulangi cara jualan yang terbukti membawa pembeli.',
  ],
  promo: [
    'Hitung batas diskon sebelum membuat promo.',
    'Pilih produk dengan margin aman untuk promo.',
    'Catat dari mana pembeli tahu promo kamu.',
  ],
};

export function getRecoveryAreaLabel(areaKey: AreaKey): string {
  return AREA_LABELS[areaKey] ?? areaKey;
}

export function formatRecoveryDate(value?: string | null): string {
  const date = value ? new Date(value) : new Date();
  const safeDate = Number.isNaN(date.getTime()) ? new Date() : date;

  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(safeDate);
}

function formatFilenameDate(value?: string | null): string {
  const date = value ? new Date(value) : new Date();
  const safeDate = Number.isNaN(date.getTime()) ? new Date() : date;
  return safeDate.toISOString().slice(0, 10);
}

export function sanitizeRecoveryFilenamePart(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function buildRecoveryFilename(
  businessName?: string | null,
  submittedAt?: string | null,
): string {
  const safeName = sanitizeRecoveryFilenamePart(businessName || 'usaha-kamu') || 'usaha-kamu';
  return `warasusaha-rencana-pulih-${safeName}-${formatFilenameDate(submittedAt)}.png`;
}

export function truncateRecoveryText(value: string, maxLength = 150): string {
  const normalized = value.replace(/\s+/g, ' ').trim();

  if (normalized.length <= maxLength) {
    return normalized;
  }

  const truncated = normalized.slice(0, maxLength);
  const lastSpace = truncated.lastIndexOf(' ');
  const safeText = lastSpace > 90 ? truncated.slice(0, lastSpace) : truncated;
  return `${safeText.trim()}...`;
}
