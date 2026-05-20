export type AreaKey = 'money' | 'stock' | 'customer' | 'dailySales' | 'promo';

export type BusinessStatus = 'sehat' | 'waspada' | 'kritis' | 'bahaya';

export type AreaStatus = 'aman' | 'waspada' | 'bahaya';

export type AreaScore = {
  key: AreaKey;
  label: string;
  score: number;
  maxScore: number;
  percentage: number;
  status: AreaStatus;
};

export type ScoringResult = {
  totalScore: number;
  status: BusinessStatus;
  areas: AreaScore[];
  leakAreaKeys: AreaKey[];
  primaryLeakKey: AreaKey;
  breakdown: {
    money: {
      profit: number;
      marginRate: number | null;
      marginScore: number;
      separationScore: number;
    };
    stock: {
      bestSellingProductScore: number;
      slowMovingStockScore: number;
    };
    customer: {
      complaintScore: number;
      repeatCustomerScore: number;
    };
    dailySales: {
      salesConditionScore: number;
      channelScore: number;
    };
    promo: {
      promoScore: number;
    };
  };
};
