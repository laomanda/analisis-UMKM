import {
  buildCleanCheckupPayload,
  calculateScoring,
  checkupInputSchema,
  generateRecoveryPlan,
  type CheckupInput,
  type AiDiagnosis,
  type RecoveryNarrative,
  type RecoveryPlan,
  type ScoringResult,
} from '@warasusaha/shared';
import { generateAiDiagnosis, generateRecoveryNarrative } from './gemini.service';
import { ValidationError, zodErrorToFieldErrors } from '../utils/httpErrors';

export type CreateCheckupResult = {
  checkupId: string;
  submittedAt: string;
  input: CheckupInput;
  scoringResult: ScoringResult;
  aiDiagnosis: AiDiagnosis;
  recoveryPlan: RecoveryPlan;
  recoveryNarrative: RecoveryNarrative;
};

function createLocalCheckupId(): string {
  const randomShortId = Math.random().toString(36).slice(2, 8);
  return `local_${Date.now()}_${randomShortId}`;
}

export async function createCheckup(input: unknown): Promise<CreateCheckupResult> {
  const cleanPayload = buildCleanCheckupPayload(input);
  const validationResult = checkupInputSchema.safeParse(cleanPayload);

  if (!validationResult.success) {
    throw new ValidationError(zodErrorToFieldErrors(validationResult.error));
  }

  const cleanInput = validationResult.data;
  const scoringResult = calculateScoring(cleanInput);
  const aiDiagnosis = await generateAiDiagnosis({ input: cleanInput, scoringResult });
  const recoveryPlan = generateRecoveryPlan({
    primaryLeakKey: scoringResult.primaryLeakKey,
    leakAreaKeys: scoringResult.leakAreaKeys,
    input: cleanInput,
    scoring: scoringResult,
  });
  const recoveryNarrative = await generateRecoveryNarrative({
    input: cleanInput,
    scoringResult,
    aiDiagnosis,
    recoveryPlan,
  });

  return {
    checkupId: createLocalCheckupId(),
    submittedAt: new Date().toISOString(),
    input: cleanInput,
    scoringResult,
    aiDiagnosis,
    recoveryPlan,
    recoveryNarrative,
  };
}
