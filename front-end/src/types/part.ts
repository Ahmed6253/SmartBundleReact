export interface Part {
  id: string;
  name: string;
  price: number;
  category: string;
  incompatibleWith: string[];
}

export const BUDGET = 1000;
