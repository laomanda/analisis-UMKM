import type {
  AiDiagnosis,
  CheckupInput,
  RecoveryNarrative,
  RecoveryPlan,
  ScoringResult,
} from '@warasusaha/shared';
import { apiPost } from '../../../lib/apiClient';

export type CreateCheckupResponse = {
  checkupId: string;
  submittedAt: string;
  input: CheckupInput;
  scoringResult: ScoringResult;
  aiDiagnosis: AiDiagnosis;
  recoveryPlan: RecoveryPlan;
  recoveryNarrative: RecoveryNarrative;
};

export function createCheckup(input: CheckupInput): Promise<CreateCheckupResponse> {
  return apiPost<CreateCheckupResponse, CheckupInput>('/api/checkups', input);
}
