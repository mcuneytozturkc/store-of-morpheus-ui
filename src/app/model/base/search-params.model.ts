export interface SearchParams {
  type?: string;
  minPrice: number;
  maxPrice: number;
  minCharacters: number;
  page: number;
  size: number;
  sort?: string;
}
