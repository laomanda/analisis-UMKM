import type {
  AiDiagnosis,
  CheckupInput,
  RecoveryNarrative,
  RecoveryPlan,
  ScoringResult,
} from '@warasusaha/shared';

export type ResultMeta = {
  checkupId?: string;
  submittedAt?: string;
};

export type LatestApiResultPayload = {
  checkupId: string;
  submittedAt: string;
  input: CheckupInput;
  scoringResult: ScoringResult;
  aiDiagnosis: AiDiagnosis;
  recoveryPlan: RecoveryPlan;
  recoveryNarrative: RecoveryNarrative;
};
