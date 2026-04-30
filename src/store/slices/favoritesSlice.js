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
        const listUrl = pokemon.url?.trim();
        const url =
          listUrl && /\/pokemon\/\d+/.test(listUrl)
            ? listUrl
            : `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(pokemon.name)}/`;
        const idMatch = url.match(/\/pokemon\/(\d+)/);
        const entry = { name: pokemon.name, url };
        if (idMatch) entry.id = parseInt(idMatch[1], 10);
        state.favorites.push(entry);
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
