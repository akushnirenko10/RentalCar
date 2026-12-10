export interface PriceRange {
  min: number;
  max: number;
}

export interface Filters {
  brands: string[];
  price: PriceRange;
}
