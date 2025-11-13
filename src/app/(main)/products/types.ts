export interface SearchParams {
  page?: string;
  brand?: string;
  query?: string;
  rating?: string;
  category?: string;
  minPrice?: string;
  maxPrice?: string;
  view?: "grid" | "list";
  sortBy?: "LATEST" | "LOW_TO_HIGH" | "HIGH_TO_LOW";
  [key: string]: string | string[] | undefined;
}
