import { createSlice } from '@reduxjs/toolkit';

const loadFavorites = () => {
  try {
    const serializedState = localStorage.getItem('pokemonFavorites');
    if (serializedState === null) {
      return [];
    }
    return JSON.parse(serializedState);
  } catch (err) {
    return [];
  }
};

const initialState = {
  favorites: loadFavorites(),
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite: (state, action) => {
      const pokemon = action.payload;
      const index = state.favorites.findIndex((p) => p.name === pokemon.name);
      
      if (index >= 0) {
        state.favorites.splice(index, 1);
      } else {
        state.favorites.push({ name: pokemon.name, url: `https://pokeapi.co/api/v2/pokemon/${pokemon.name}` });
      }
      
      try {
        localStorage.setItem('pokemonFavorites', JSON.stringify(state.favorites));
      } catch (err) {
        console.error("Could not save favorites to localStorage", err);
      }
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
