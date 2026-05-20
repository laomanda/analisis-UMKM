import type { AreaKey } from './scoring.types';

export type RecoveryDay = {
  day: number;
  title: string;
  description: string;
  actionItems: string[];
  estimatedTime: string;
  focusAreaKey: AreaKey;
};

export type RecoveryPlan = {
  primaryFocusAreaKey: AreaKey;
  supportingFocusAreaKeys?: AreaKey[];
  title: string;
  description: string;
  contextNote?: string;
  days: RecoveryDay[];
};

export type RecoveryNarrative = {
  opening: string;
  whyThisFocus: string;
  weeklyStrategy: string;
  personalTips: string[];
  encouragement: string;
  cautionNote: string;
  generatedBy: 'gemini' | 'fallback';
};
