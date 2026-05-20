export type {
  AreaKey,
  AreaStatus,
  BusinessStatus,
  AreaScore,
  ScoringResult,
} from './scoring.types';

export type BusinessType =
  | 'makanan_minuman'
  | 'fashion'
  | 'kebutuhan_harian'
  | 'jasa'
  | 'produk_digital'
  | 'lainnya';

export type MainProblem =
  | 'uang'
  | 'stok'
  | 'pelanggan'
  | 'jualan_sepi'
  | 'promo'
  | 'catatan'
  | 'bingung'
  | 'lainnya';

export type CheckupInput = {
  businessName: string;
  businessType: BusinessType;
  businessTypeOther?: string;
  salesChannels: string[];

  weeklySalesCondition: "rame" | "biasa" | "sepi" | "tidak_yakin";
  weeklyRevenue: number;
  weeklyCost: number;
  moneySeparation: "terpisah" | "kadang" | "sering" | "tidak_tahu";

  bestSellingProduct: string;
  slowMovingStock: "tidak_ada" | "sedikit" | "banyak" | "tidak_tahu";
  slowMovingProduct?: string;

  complaintLevel: "tidak_ada" | "sedikit" | "banyak" | "tidak_tahu";
  repeatCustomer: "sering" | "kadang" | "jarang" | "tidak_tahu";

  promoUsage: "tidak" | "sedikit" | "sering" | "tidak_tahu";

  mainProblem: MainProblem;

  mainProblemOther?: string;
  problemNote?: string;
};
