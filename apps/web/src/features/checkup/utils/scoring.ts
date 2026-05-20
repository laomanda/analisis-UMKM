import {
  CheckupInput,
  ScoringResult,
  AreaScore,
  AreaKey,
  BusinessStatus,
  AreaStatus,
  SCORING_WEIGHTS,
  STATUS_THRESHOLDS,
  AREA_LABELS,
} from '@warasusaha/shared';

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function getBusinessStatus(totalScore: number): BusinessStatus {
  const score = clamp(Math.round(totalScore), 0, 100);
  if (score >= STATUS_THRESHOLDS.sehat) return 'sehat';
  if (score >= STATUS_THRESHOLDS.waspada) return 'waspada';
  if (score >= STATUS_THRESHOLDS.kritis) return 'kritis';
  return 'bahaya';
}

export function getAreaStatus(percentage: number): AreaStatus {
  if (percentage >= 75) return 'aman';
  if (percentage >= 50) return 'waspada';
  return 'bahaya';
}

function createAreaScore(
  key: AreaKey,
  score: number,
  maxScore: number
): AreaScore {
  const clampedScore = clamp(score, 0, maxScore);
  const percentage = Math.round((clampedScore / maxScore) * 100);
  return {
    key,
    label: AREA_LABELS[key],
    score: clampedScore,
    maxScore,
    percentage,
    status: getAreaStatus(percentage),
  };
}

export function getLeakAreaKeys(areas: AreaScore[]): AreaKey[] {
  const tieBreakerPriority: Record<AreaKey, number> = {
    money: 1,
    stock: 2,
    customer: 3,
    dailySales: 4,
    promo: 5,
  };

  const sorted = [...areas].sort((a, b) => {
    if (a.percentage === b.percentage) {
      return tieBreakerPriority[a.key] - tieBreakerPriority[b.key];
    }
    return a.percentage - b.percentage;
  });

  return sorted.slice(0, 3).map((a) => a.key);
}

export function calculateScoring(input: CheckupInput): ScoringResult {
  // AREA 1 - UANG (Max 30)
  const maxMoney = SCORING_WEIGHTS.money;
  const profit = input.weeklyRevenue - input.weeklyCost;
  let marginRate: number | null = null;
  let marginScore = 0;
  
  if (input.weeklyRevenue <= 0) {
    marginRate = null;
    marginScore = 3; // Data tidak valid
  } else {
    marginRate = profit / input.weeklyRevenue;
    const percentageMargin = marginRate * 100;
    if (percentageMargin >= 30) {
      marginScore = 20;
    } else if (percentageMargin >= 15) {
      marginScore = 14;
    } else if (percentageMargin > 0) {
      marginScore = 7;
    } else {
      marginScore = 0;
    }
  }

  let separationScore = 0;
  switch (input.moneySeparation) {
    case 'terpisah':
      separationScore = 10;
      break;
    case 'kadang':
      separationScore = 6;
      break;
    case 'sering':
      separationScore = 1;
      break;
    case 'tidak_tahu':
      separationScore = 3;
      break;
  }

  const moneyScore = marginScore + separationScore;
  const moneyArea = createAreaScore('money', moneyScore, maxMoney);

  // AREA 2 - STOK (Max 20)
  const maxStock = SCORING_WEIGHTS.stock;
  let bestSellingProductScore = 2;
  if (input.bestSellingProduct && input.bestSellingProduct.trim().length >= 2) {
    bestSellingProductScore = 6;
  }

  let slowMovingStockScore = 0;
  switch (input.slowMovingStock) {
    case 'tidak_ada':
      slowMovingStockScore = 14;
      break;
    case 'sedikit':
      slowMovingStockScore = 9;
      break;
    case 'banyak':
      slowMovingStockScore = 3;
      break;
    case 'tidak_tahu':
      slowMovingStockScore = 5;
      break;
  }
  
  const stockScore = bestSellingProductScore + slowMovingStockScore;
  const stockArea = createAreaScore('stock', stockScore, maxStock);

  // AREA 3 - PELANGGAN (Max 20)
  const maxCustomer = SCORING_WEIGHTS.customer;
  let complaintScore = 0;
  switch (input.complaintLevel) {
    case 'tidak_ada':
      complaintScore = 10;
      break;
    case 'sedikit':
      complaintScore = 7;
      break;
    case 'banyak':
      complaintScore = 2;
      break;
    case 'tidak_tahu':
      complaintScore = 4;
      break;
  }

  let repeatCustomerScore = 0;
  switch (input.repeatCustomer) {
    case 'sering':
      repeatCustomerScore = 10;
      break;
    case 'kadang':
      repeatCustomerScore = 7;
      break;
    case 'jarang':
      repeatCustomerScore = 2;
      break;
    case 'tidak_tahu':
      repeatCustomerScore = 4;
      break;
  }

  const customerScore = complaintScore + repeatCustomerScore;
  const customerArea = createAreaScore('customer', customerScore, maxCustomer);

  // AREA 4 - JUALAN HARIAN (Max 15)
  const maxDailySales = SCORING_WEIGHTS.dailySales;
  let salesConditionScore = 0;
  switch (input.weeklySalesCondition) {
    case 'rame':
      salesConditionScore = 10;
      break;
    case 'biasa':
      salesConditionScore = 7;
      break;
    case 'sepi':
      salesConditionScore = 2;
      break;
    case 'tidak_yakin':
      salesConditionScore = 4;
      break;
  }

  let channelScore = 0;
  if (input.salesChannels && input.salesChannels.length > 0) {
    if (input.salesChannels.includes('campuran')) {
      channelScore = 5;
    } else if (input.salesChannels.length >= 2) {
      channelScore = 5;
    } else if (input.salesChannels.length === 1) {
      channelScore = 3;
    } else {
      channelScore = 1;
    }
  } else {
    channelScore = 1;
  }

  const dailySalesScore = salesConditionScore + channelScore;
  const dailySalesArea = createAreaScore('dailySales', dailySalesScore, maxDailySales);

  // AREA 5 - PROMO (Max 15)
  const maxPromo = SCORING_WEIGHTS.promo;
  let promoScoreVal = 0;
  switch (input.promoUsage) {
    case 'sedikit':
      promoScoreVal = 15;
      break;
    case 'tidak':
      promoScoreVal = 11;
      break;
    case 'sering':
      promoScoreVal = 6;
      break;
    case 'tidak_tahu':
      promoScoreVal = 5;
      break;
  }

  const promoArea = createAreaScore('promo', promoScoreVal, maxPromo);

  // TOTAL
  const areas = [moneyArea, stockArea, customerArea, dailySalesArea, promoArea];
  const totalScoreVal = areas.reduce((sum, area) => sum + area.score, 0);
  const totalScore = clamp(Math.round(totalScoreVal), 0, 100);
  
  const status = getBusinessStatus(totalScore);
  const leakAreaKeys = getLeakAreaKeys(areas);
  const primaryLeakKey = leakAreaKeys[0];

  return {
    totalScore,
    status,
    areas,
    leakAreaKeys,
    primaryLeakKey,
    breakdown: {
      money: {
        profit,
        marginRate,
        marginScore,
        separationScore,
      },
      stock: {
        bestSellingProductScore,
        slowMovingStockScore,
      },
      customer: {
        complaintScore,
        repeatCustomerScore,
      },
      dailySales: {
        salesConditionScore,
        channelScore,
      },
      promo: {
        promoScore: promoScoreVal,
      },
    },
  };
}
