import type { AreaKey } from './scoring.types';

export type LeakExplanation = {
  areaKey: AreaKey;
  title: string;
  explanation: string;
  practicalHint: string;
};

export type AiDiagnosis = {
  summary: string;
  mainInsight: string;
  leakExplanations: LeakExplanation[];
  recommendedFocus: {
    areaKey: AreaKey;
    title: string;
    reason: string;
    firstAction: string;
  };
  cautionNote: string;
  generatedBy: 'gemini' | 'fallback';
};
