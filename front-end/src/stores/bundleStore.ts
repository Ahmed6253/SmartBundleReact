import { create } from "zustand";
import { persist } from "zustand/middleware";

type Selected = Record<string, string>;
interface BundleStore {
  selected: Record<string, string>;
  setPart: (category: string, id: string) => void;
  clearCategory: (category: string) => void;
  removePart: (partId: string) => void;
  reset: () => void;
  undo: () => void;
  redo: () => void;
  pastStack: Selected[];
  futureStack: Selected[];
}

const LIMIT = 8;

export const useBundleStore = create<BundleStore>()(
  persist(
    (set) => {
      const save = (s: BundleStore, selected: Selected) => ({
        selected,
        pastStack: [s.selected, ...s.pastStack].slice(0, LIMIT),
        futureStack: [],
      });

      return {
        selected: {},
        pastStack: [],
        futureStack: [],

        setPart: (category, id) =>
          set((state) => save(state, { ...state.selected, [category]: id })),

        clearCategory: (category) =>
          set((state) => {
            const updated = { ...state.selected };
            delete updated[category];
            return save(state, updated);
          }),

        removePart: (partId) =>
          set((state) => {
            const entry = Object.entries(state.selected).find(
              ([, id]) => id === partId,
            );
            if (!entry) return state;
            const updated = { ...state.selected };
            delete updated[entry[0]];
            return save(state, updated);
          }),

        reset: () => set((state) => save(state, {})),

        undo: () =>
          set((state) => {
            if (!state.pastStack.length) return state;
            const prev = state.pastStack[0];
            return {
              selected: prev,
              pastStack: state.pastStack.slice(1),
              futureStack: [state.selected, ...state.futureStack].slice(
                0,
                LIMIT,
              ),
            };
          }),

        redo: () =>
          set((state) => {
            if (!state.futureStack.length) return state;
            const upComing = state.futureStack[0];
            return {
              selected: upComing,
              pastStack: [state.selected, ...state.pastStack].slice(0, LIMIT),
              futureStack: state.futureStack.slice(1),
            };
          }),
      };
    },
    {
      name: "BundleStore",
      partialize: (s) => ({ selected: s.selected }),
    },
  ),
);
