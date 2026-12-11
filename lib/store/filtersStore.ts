import { Option } from "@/components/Filters/selectStyles";
import { CarFilters } from "@/types/filters";
import { create } from "zustand";

interface Draft {
  brand: Option | null;
  price: Option | null;
  minMileage: string;
  maxMileage: string;
}

interface FiltersStore {
  filters: CarFilters;
  draft: Draft;
  setFilters: (filters: CarFilters) => void;
  setDraft: (patch: Partial<Draft>) => void;
  resetFilters: () => void;
}

const emptyDraft: Draft = {
  brand: null,
  price: null,
  minMileage: "",
  maxMileage: "",
};

export const useFiltersStore = create<FiltersStore>()((set) => ({
  filters: {},
  draft: emptyDraft,
  setFilters: (filters) => set({ filters }),
  setDraft: (patch) => set((s) => ({ draft: { ...s.draft, ...patch } })),
  resetFilters: () => set({ filters: {}, draft: emptyDraft }),
}));
