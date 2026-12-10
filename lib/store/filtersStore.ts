import { CarFilters } from "@/types/filters";
import { create } from "zustand";

interface FiltersStore {
  filters: CarFilters;
  setFilters: (filters: CarFilters) => void;
}

export const useFiltersStore = create<FiltersStore>()((set) => ({
  filters: {},
  setFilters: (filters) => set({ filters }),
}));
