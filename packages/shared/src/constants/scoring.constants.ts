import type { AreaKey, AreaStatus, BusinessStatus } from '../types/scoring.types';

export const AREA_LABELS: Record<AreaKey, string> = {
  money: 'Uang',
  stock: 'Stok',
  customer: 'Pelanggan',
  dailySales: 'Jualan Harian',
  promo: 'Promo',
};

export const SCORING_WEIGHTS: Record<AreaKey, number> = {
  money: 30,
  stock: 20,
  customer: 20,
  dailySales: 15,
  promo: 15,
};

export const STATUS_THRESHOLDS: Record<BusinessStatus, number> = {
  sehat: 80,
  waspada: 60,
  kritis: 40,
  bahaya: 0,
};

export const BUSINESS_STATUS_LABELS: Record<BusinessStatus, string> = {
  sehat: 'Sehat',
  waspada: 'Waspada',
  kritis: 'Kritis',
  bahaya: 'Bahaya',
};

export const AREA_STATUS_LABELS: Record<AreaStatus, string> = {
  aman: 'Aman',
  waspada: 'Waspada',
  bahaya: 'Bahaya',
};
