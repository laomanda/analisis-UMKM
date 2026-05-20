import type {
  AreaKey,
  AreaScore,
  AreaStatus,
  BusinessStatus,
  CheckupInput,
  ScoringResult,
} from '../types/checkup.types';
import { AREA_LABELS, SCORING_WEIGHTS, STATUS_THRESHOLDS } from '../constants/scoring.constants';

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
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

function createAreaScore(key: AreaKey, score: number, maxScore: number): AreaScore {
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

function getLeakAreaKeys(areas: AreaScore[]): AreaKey[] {
  const tieBreakerPriority: Record<AreaKey, number> = {
    money: 1,
    stock: 2,
    customer: 3,
    dailySales: 4,
    promo: 5,
  };

  return [...areas]
    .sort((a, b) => {
      if (a.percentage === b.percentage) {
        return tieBreakerPriority[a.key] - tieBreakerPriority[b.key];
      }

      return a.percentage - b.percentage;
    })
    .slice(0, 3)
    .map((area) => area.key);
}

export function calculateScoring(input: CheckupInput): ScoringResult {
  const profit = input.weeklyRevenue - input.weeklyCost;
  let marginRate: number | null = null;
  let marginScore = 0;

  if (input.weeklyRevenue <= 0) {
    marginScore = 3;
  } else {
    marginRate = profit / input.weeklyRevenue;
    const percentageMargin = marginRate * 100;

    if (percentageMargin >= 30) {
      marginScore = 20;
    } else if (percentageMargin >= 15) {
      marginScore = 14;
    } else if (percentageMargin > 0) {
      marginScore = 7;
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

  const moneyArea = createAreaScore('money', marginScore + separationScore, SCORING_WEIGHTS.money);

  const bestSellingProductScore = input.bestSellingProduct.trim().length >= 2 ? 6 : 2;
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

  const stockArea = createAreaScore(
    'stock',
    bestSellingProductScore + slowMovingStockScore,
    SCORING_WEIGHTS.stock
  );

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

  const customerArea = createAreaScore(
    'customer',
    complaintScore + repeatCustomerScore,
    SCORING_WEIGHTS.customer
  );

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

  let channelScore = 1;
  if (input.salesChannels.length > 0) {
    if (input.salesChannels.includes('campuran') || input.salesChannels.length >= 2) {
      channelScore = 5;
    } else {
      channelScore = 3;
    }
  }

  const dailySalesArea = createAreaScore(
    'dailySales',
    salesConditionScore + channelScore,
    SCORING_WEIGHTS.dailySales
  );

  let promoScore = 0;
  switch (input.promoUsage) {
    case 'sedikit':
      promoScore = 15;
      break;
    case 'tidak':
      promoScore = 11;
      break;
    case 'sering':
      promoScore = 6;
      break;
    case 'tidak_tahu':
      promoScore = 5;
      break;
  }

  const promoArea = createAreaScore('promo', promoScore, SCORING_WEIGHTS.promo);
  const areas = [moneyArea, stockArea, customerArea, dailySalesArea, promoArea];
  const totalScore = clamp(
    Math.round(areas.reduce((sum, area) => sum + area.score, 0)),
    0,
    100
  );
  const leakAreaKeys = getLeakAreaKeys(areas);

  return {
    totalScore,
    status: getBusinessStatus(totalScore),
    areas,
    leakAreaKeys,
    primaryLeakKey: leakAreaKeys[0],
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
        promoScore,
      },
    },
  };
}
