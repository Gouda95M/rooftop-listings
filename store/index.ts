import { configureStore } from '@reduxjs/toolkit';
import { favoritesReducer } from './slices/favoritesSlice';
import { filtersReducer } from './slices/filtersSlice';

export const makeStore = () =>
  configureStore({
    reducer: {
      favorites: favoritesReducer,
      filters: filtersReducer,
    },
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
