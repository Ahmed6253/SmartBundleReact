import { useBundleStore } from "../stores/bundleStore";

export function useBundleHistory() {
  const undo = useBundleStore((state) => state.undo);
  const redo = useBundleStore((state) => state.redo);
  const canUndo = useBundleStore((state) => state.pastStack.length > 0);
  const canRedo = useBundleStore((state) => state.futureStack.length > 0);

  return { undo, redo, canUndo, canRedo };
}

export type BundleHistory = ReturnType<typeof useBundleHistory>;
