import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface FavoritesState {
  ids: string[];
  hydrated: boolean;
}

const initialState: FavoritesState = { ids: [], hydrated: false };

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite(state, action: PayloadAction<string>) {
      const id = action.payload;
      state.ids = state.ids.includes(id) ? state.ids.filter((item) => item !== id) : [...state.ids, id];
    },
    hydrateFavorites(state, action: PayloadAction<string[]>) {
      state.ids = action.payload;
      state.hydrated = true;
    },
  },
});

export const { toggleFavorite, hydrateFavorites } = favoritesSlice.actions;
export const favoritesReducer = favoritesSlice.reducer;
