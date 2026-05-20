import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

type RecoveryProgressState = {
  checkedItems: Record<string, boolean>;
  toggleItem: (itemId: string) => void;
  resetProgress: () => void;
};

export const useRecoveryProgressStore = create<RecoveryProgressState>()(
  persist(
    (set) => ({
      checkedItems: {},

      toggleItem: (itemId) =>
        set((state) => ({
          checkedItems: {
            ...state.checkedItems,
            [itemId]: !state.checkedItems[itemId],
          },
        })),

      resetProgress: () => set({ checkedItems: {} }),
    }),
    {
      name: 'warasusaha-recovery-progress',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
