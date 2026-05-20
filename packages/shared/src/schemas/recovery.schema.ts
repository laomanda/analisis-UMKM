import { z } from 'zod';
import { areaKeySchema } from './checkup.schema';

export const recoveryDaySchema = z.object({
  day: z.number().int().min(1).max(7),
  title: z.string().trim().min(2),
  description: z.string().trim().min(10),
  actionItems: z.array(z.string().trim().min(2)).min(2),
  estimatedTime: z.string().trim().min(2),
  focusAreaKey: areaKeySchema,
});

export const recoveryPlanSchema = z.object({
  primaryFocusAreaKey: areaKeySchema,
  supportingFocusAreaKeys: z.array(areaKeySchema).optional(),
  title: z.string().trim().min(2),
  description: z.string().trim().min(10),
  contextNote: z.string().trim().min(10).optional(),
  days: z.array(recoveryDaySchema).length(7),
});

export const recoveryNarrativeSchema = z.object({
  opening: z.string().trim().min(10),
  whyThisFocus: z.string().trim().min(10),
  weeklyStrategy: z.string().trim().min(10),
  personalTips: z.array(z.string().trim().min(10)).min(2).max(4),
  encouragement: z.string().trim().min(10),
  cautionNote: z.string().trim().min(10),
  generatedBy: z.enum(['gemini', 'fallback']),
});
