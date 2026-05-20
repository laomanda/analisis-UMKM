import { z } from 'zod';
import { areaKeySchema } from './checkup.schema';

export const leakExplanationSchema = z.object({
  areaKey: areaKeySchema,
  title: z.string().trim().min(2),
  explanation: z.string().trim().min(10),
  practicalHint: z.string().trim().min(10),
});

export const aiDiagnosisSchema = z.object({
  summary: z.string().trim().min(10),
  mainInsight: z.string().trim().min(10),
  leakExplanations: z.array(leakExplanationSchema).min(1).max(3),
  recommendedFocus: z.object({
    areaKey: areaKeySchema,
    title: z.string().trim().min(2),
    reason: z.string().trim().min(10),
    firstAction: z.string().trim().min(10),
  }),
  cautionNote: z.string().trim().min(10),
  generatedBy: z.enum(['gemini', 'fallback']),
});
