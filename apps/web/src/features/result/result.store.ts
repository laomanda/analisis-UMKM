import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type {
  AiDiagnosis,
  CheckupInput,
  RecoveryNarrative,
  RecoveryPlan,
  ScoringResult,
} from '@warasusaha/shared';
import type { LatestApiResultPayload, ResultMeta } from './result.types';

type ResultState = {
  latestCheckupId: string | null;
  latestSubmittedAt: string | null;
  latestScoringResult: ScoringResult | null;
  latestCheckupInput: CheckupInput | null;
  latestAiDiagnosis: AiDiagnosis | null;
  latestRecoveryPlan: RecoveryPlan | null;
  latestRecoveryNarrative: RecoveryNarrative | null;

  setLatestResult: (input: CheckupInput, scoring: ScoringResult, meta?: ResultMeta) => void;
  setLatestApiResult: (payload: LatestApiResultPayload) => void;
  resetLatestResult: () => void;
};

export const useResultStore = create<ResultState>()(
  persist(
    (set) => ({
      latestCheckupId: null,
      latestSubmittedAt: null,
      latestScoringResult: null,
      latestCheckupInput: null,
      latestAiDiagnosis: null,
      latestRecoveryPlan: null,
      latestRecoveryNarrative: null,

      setLatestResult: (input, scoring, meta) =>
        set({
          latestCheckupId: meta?.checkupId ?? null,
          latestSubmittedAt: meta?.submittedAt ?? null,
          latestCheckupInput: input,
          latestScoringResult: scoring,
          latestAiDiagnosis: null,
          latestRecoveryPlan: null,
          latestRecoveryNarrative: null,
        }),
      setLatestApiResult: (payload) =>
        set({
          latestCheckupId: payload.checkupId,
          latestSubmittedAt: payload.submittedAt,
          latestCheckupInput: payload.input,
          latestScoringResult: payload.scoringResult,
          latestAiDiagnosis: payload.aiDiagnosis,
          latestRecoveryPlan: payload.recoveryPlan,
          latestRecoveryNarrative: payload.recoveryNarrative,
        }),
      resetLatestResult: () =>
        set({
          latestCheckupId: null,
          latestSubmittedAt: null,
          latestCheckupInput: null,
          latestScoringResult: null,
          latestAiDiagnosis: null,
          latestRecoveryPlan: null,
          latestRecoveryNarrative: null,
        }),
    }),
    {
      name: 'warasusaha-latest-result',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
