import {
  AREA_LABELS,
  BUSINESS_STATUS_LABELS,
  type AreaKey,
  type BusinessStatus,
} from '@warasusaha/shared';

export const AUDIT_CARD_SIZE = {
  width: 1080,
  height: 1350,
} as const;

export const STATUS_STYLE: Record<
  BusinessStatus,
  { label: string; color: string; background: string; border: string }
> = {
  sehat: {
    label: BUSINESS_STATUS_LABELS.sehat,
    color: '#047857',
    background: '#D1FAE5',
    border: '#A7F3D0',
  },
  waspada: {
    label: BUSINESS_STATUS_LABELS.waspada,
    color: '#B45309',
    background: '#FEF3C7',
    border: '#FCD34D',
  },
  kritis: {
    label: BUSINESS_STATUS_LABELS.kritis,
    color: '#C2410C',
    background: '#FFEDD5',
    border: '#FDBA74',
  },
  bahaya: {
    label: BUSINESS_STATUS_LABELS.bahaya,
    color: '#B91C1C',
    background: '#FEE2E2',
    border: '#FCA5A5',
  },
};

export const FALLBACK_SUMMARY: Record<BusinessStatus, string> = {
  sehat:
    'Usaha kamu terlihat cukup sehat. Tetap pantau area kecil yang mulai melemah.',
  waspada:
    'Usaha kamu masih berjalan, tapi ada beberapa bagian yang perlu dirapikan.',
  kritis:
    'Ada sinyal penting yang perlu diperhatikan agar usaha tidak makin berat.',
  bahaya:
    'Kondisi usaha perlu perhatian serius. Mulai dari langkah kecil yang paling aman.',
};

export function getAuditAreaLabel(areaKey: AreaKey): string {
  return AREA_LABELS[areaKey] ?? areaKey;
}

export function formatAuditDate(value?: string | null): string {
  const date = value ? new Date(value) : new Date();

  if (Number.isNaN(date.getTime())) {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date());
  }

  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

function formatFilenameDate(value?: string | null): string {
  const date = value ? new Date(value) : new Date();
  const safeDate = Number.isNaN(date.getTime()) ? new Date() : date;
  return safeDate.toISOString().slice(0, 10);
}

export function sanitizeFilenamePart(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function buildAuditFilename(businessName?: string | null, submittedAt?: string | null): string {
  const safeName = sanitizeFilenamePart(businessName || 'usaha-kamu') || 'usaha-kamu';
  return `warasusaha-audit-${safeName}-${formatFilenameDate(submittedAt)}.png`;
}

export function truncateAuditText(value: string, maxLength = 170): string {
  const normalized = value.replace(/\s+/g, ' ').trim();

  if (normalized.length <= maxLength) {
    return normalized;
  }

  const truncated = normalized.slice(0, maxLength);
  const lastSpace = truncated.lastIndexOf(' ');
  const safeText = lastSpace > 120 ? truncated.slice(0, lastSpace) : truncated;
  return `${safeText.trim()}...`;
}
