import { z } from 'zod';
import { areaKeySchema, areaStatusSchema, businessStatusSchema } from './checkup.schema';

export const areaScoreSchema = z.object({
  key: areaKeySchema,
  label: z.string(),
  score: z.number(),
  maxScore: z.number(),
  percentage: z.number(),
  status: areaStatusSchema,
});

export const scoringResultSchema = z.object({
  totalScore: z.number(),
  status: businessStatusSchema,
  areas: z.array(areaScoreSchema),
  leakAreaKeys: z.array(areaKeySchema),
  primaryLeakKey: areaKeySchema,
  breakdown: z.object({
    money: z.object({
      profit: z.number(),
      marginRate: z.number().nullable(),
      marginScore: z.number(),
      separationScore: z.number(),
    }),
    stock: z.object({
      bestSellingProductScore: z.number(),
      slowMovingStockScore: z.number(),
    }),
    customer: z.object({
      complaintScore: z.number(),
      repeatCustomerScore: z.number(),
    }),
    dailySales: z.object({
      salesConditionScore: z.number(),
      channelScore: z.number(),
    }),
    promo: z.object({
      promoScore: z.number(),
    }),
  }),
});
