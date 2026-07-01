import { useRef } from "react";
import type { KeyboardEvent } from "react";
import type { BundleSelection } from "../hooks/useBundleSelection";
import type { BundleActions } from "../hooks/useBundleActions";
import type { Part } from "../types/part";
import PartCard from "./PartCard";

type CategoryPartsProps = {
  category: string;
  parts: Part[];
} & Pick<
  BundleSelection,
  "isSelected" | "isIncompatible" | "wouldExceedBudget" | "getConflict"
> & { onSelect: BundleActions["select"] };

function CategoryParts({
  category,
  parts,
  isSelected,
  isIncompatible,
  wouldExceedBudget,
  getConflict,
  onSelect,
}: Readonly<CategoryPartsProps>) {
  const itemsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const focusItem = (index: number) => {
    const count = parts.length;
    if (count === 0) return;
    const next = ((index % count) + count) % count;
    itemsRef.current[next]?.focus();
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
        event.preventDefault();
        focusItem(index + 1);
        break;
      case "ArrowUp":
      case "ArrowLeft":
        event.preventDefault();
        focusItem(index - 1);
        break;
      case "Home":
        event.preventDefault();
        focusItem(0);
        break;
      case "End":
        event.preventDefault();
        focusItem(parts.length - 1);
        break;
    }
  };

  const selectedIndex = parts.findIndex((part) => isSelected(part));
  const activeIndex = Math.max(selectedIndex, 0);

  return (
    <div
      role="radiogroup"
      aria-label={category}
      className="grid grid-cols-1 sm:grid-cols-2 gap-3"
    >
      {parts.map((part, index) => (
        <PartCard
          key={part.id}
          ref={(el) => {
            itemsRef.current[index] = el;
          }}
          part={part}
          selected={isSelected(part)}
          incompatible={isIncompatible(part)}
          overBudget={wouldExceedBudget(part)}
          conflictName={getConflict(part)?.name}
          tabIndex={index === activeIndex ? 0 : -1}
          onKeyDown={(event) => handleKeyDown(event, index)}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}

export default CategoryParts;
