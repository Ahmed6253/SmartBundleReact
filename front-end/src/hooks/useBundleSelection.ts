import { useBundleStore } from "../stores/bundleStore";
import type { Catalog } from "./useCatalog";
import { BUDGET, type Part } from "../types/part";

export function useBundleSelection({ partsById }: Catalog) {
  const selected = useBundleStore((state) => state.selected);

  const selectedParts = Object.values(selected)
    .map((id) => partsById.get(id))
    .filter((part): part is Part => part !== undefined);

  const total = selectedParts.reduce((sum, part) => sum + part.price, 0);
  const remaining = BUDGET - total;

  const selectedIds = new Set(selectedParts.map((part) => part.id));

  const blockedIds = new Set<string>();
  for (const part of selectedParts) {
    for (const id of part.incompatibleWith) blockedIds.add(id);
  }

  const isSelected = (part: Part) => selectedIds.has(part.id);

  const isIncompatible = (part: Part) =>
    !selectedIds.has(part.id) && blockedIds.has(part.id);

  const getConflict = (part: Part) =>
    selectedParts.find(
      (sel) =>
        sel.incompatibleWith.includes(part.id) ||
        part.incompatibleWith.includes(sel.id),
    );

  const deltaFor = (part: Part) => {
    const currentId = selected[part.category];
    const current = currentId ? partsById.get(currentId) : undefined;
    return part.price - (current?.price ?? 0);
  };

  const wouldExceedBudget = (part: Part) =>
    !selectedIds.has(part.id) && total + deltaFor(part) > BUDGET;

  return {
    selected,
    selectedParts,
    total,
    remaining,
    isSelected,
    isIncompatible,
    getConflict,
    deltaFor,
    wouldExceedBudget,
  };
}

export type BundleSelection = ReturnType<typeof useBundleSelection>;
