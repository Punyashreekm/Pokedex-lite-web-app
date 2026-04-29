import { configureStore } from '@reduxjs/toolkit';
import { pokemonApi } from './api/pokemonApi';
import favoritesReducer from './slices/favoritesSlice';

export const store = configureStore({
  reducer: {
    [pokemonApi.reducerPath]: pokemonApi.reducer,
    favorites: favoritesReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(pokemonApi.middleware),
});
