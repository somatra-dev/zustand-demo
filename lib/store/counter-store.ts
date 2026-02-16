import { create } from "zustand";
import { persist } from "zustand/middleware";

type CounterStore = {
  count: number;
  hasHydrated: boolean;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
  setHasHydrated: (value: boolean) => void;
};

export const useCounterStore = create<CounterStore>()(
  persist(
    (set) => ({
      count: 0,
      hasHydrated: false,
      increment: () => set((state) => ({ count: state.count + 1 })),
      decrement: () => set((state) => ({ count: state.count - 1 })),
      reset: () => set({ count: 0 }),
      setHasHydrated: (value) => set({ hasHydrated: value }),
    }),
    {
      name: "zustand-counter",
      onRehydrateStorage: () => (state, error) => {
        if (!error) {
          state?.setHasHydrated(true);
        }
      },
      partialize: (state) => ({ count: state.count }),
    }
  )
);
