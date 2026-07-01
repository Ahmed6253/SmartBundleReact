import { App } from "antd";
import { useBundleStore } from "../stores/bundleStore";
import type { BundleSelection } from "./useBundleSelection";
import { BUDGET, type Part } from "../types/part";

export function useBundleActions(selection: BundleSelection) {
  const { message } = App.useApp();
  const setPart = useBundleStore((state) => state.setPart);
  const clearCategory = useBundleStore((state) => state.clearCategory);
  const removePart = useBundleStore((state) => state.removePart);
  const reset = useBundleStore((state) => state.reset);

  const select = (part: Part) => {
    if (selection.isSelected(part)) {
      clearCategory(part.category);
      return;
    }
    if (selection.isIncompatible(part)) return;
    if (selection.wouldExceedBudget(part)) {
      const over = selection.total + selection.deltaFor(part) - BUDGET;
      message.warning(
        `Adding ${part.name} ($${part.price}) would put you $${over} over the $${BUDGET} budget — remove something first.`,
      );
      return;
    }
    setPart(part.category, part.id);
  };

  return { select, remove: removePart, reset };
}

export type BundleActions = ReturnType<typeof useBundleActions>;
