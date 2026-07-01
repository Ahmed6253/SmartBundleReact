import type { Part } from "../types/part";

export function useCatalog(parts: Part[]) {
  const partsById = new Map<string, Part>();
  for (const part of parts) partsById.set(part.id, part);

  const categories: string[] = [];
  for (const part of parts) {
    if (!categories.includes(part.category)) categories.push(part.category);
  }

  const partsByCategory = new Map<string, Part[]>();
  for (const part of parts) {
    const list = partsByCategory.get(part.category) ?? [];
    list.push(part);
    partsByCategory.set(part.category, list);
  }

  return { partsById, categories, partsByCategory };
}

export type Catalog = ReturnType<typeof useCatalog>;
