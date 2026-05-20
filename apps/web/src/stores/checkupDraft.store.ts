import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { CheckupInput } from '../features/checkup/schemas/checkup.schema';

type CheckupDraftState = {
  draft: Partial<CheckupInput>;
  latestGuestPayload?: CheckupInput | null;
  updatedAt?: string | null;

  setDraft: (draft: Partial<CheckupInput>) => void;
  updateDraft: (fields: Partial<CheckupInput>) => void;
  resetDraft: () => void;
  setLatestGuestPayload: (payload: CheckupInput | null) => void;
};

const initialDraft: Partial<CheckupInput> = {
  salesChannels: [],
};

export const useCheckupDraftStore = create<CheckupDraftState>()(
  persist(
    (set) => ({
      draft: initialDraft,
      latestGuestPayload: null,
      updatedAt: null,

      setDraft: (draft) => set({ draft, updatedAt: new Date().toISOString() }),
      updateDraft: (fields) =>
        set((state) => ({
          draft: { ...state.draft, ...fields },
          updatedAt: new Date().toISOString(),
        })),
      resetDraft: () => set({ draft: initialDraft, updatedAt: null }),
      setLatestGuestPayload: (payload) => set({ latestGuestPayload: payload }),
    }),
    {
      name: 'warasusaha-checkup-draft',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
