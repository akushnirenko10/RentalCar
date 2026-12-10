export interface PriceRange {
  min: number;
  max: number;
}

export interface Filters {
  brands: string[];
  price: PriceRange;
}

export interface CarFilters {
  brand?: string;
  price?: string;
  minMileage?: string;
  maxMileage?: string;
}
