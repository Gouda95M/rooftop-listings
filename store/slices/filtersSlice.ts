import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { PropertyType } from '@/lib/types';

export type SortKey = 'newest' | 'price-asc' | 'price-desc' | 'area-desc';

export interface FiltersState {
  q: string;
  type: PropertyType | 'all';
  minPrice: string;
  maxPrice: string;
  minArea: string;
  maxArea: string;
  rooms: string;
  sort: SortKey;
}

const initialState: FiltersState = {
  q: '',
  type: 'all',
  minPrice: '',
  maxPrice: '',
  minArea: '',
  maxArea: '',
  rooms: 'any',
  sort: 'newest',
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setFilter<K extends keyof FiltersState>(
      state: FiltersState,
      action: PayloadAction<{ key: K; value: FiltersState[K] }>,
    ) {
      state[action.payload.key] = action.payload.value;
    },
    setFilters(state, action: PayloadAction<Partial<FiltersState>>) {
      Object.assign(state, action.payload);
    },
    resetFilters() {
      return initialState;
    },
  },
});

export const { setFilter, setFilters, resetFilters } = filtersSlice.actions;
export const filtersReducer = filtersSlice.reducer;
