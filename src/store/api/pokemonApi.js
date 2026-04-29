import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const pokemonApi = createApi({
  reducerPath: 'pokemonApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://pokeapi.co/api/v2/' }),
  endpoints: (builder) => ({
    getPokemons: builder.query({
      query: ({ limit = 20, offset = 0 }) => `pokemon?limit=${limit}&offset=${offset}`,
    }),
    getPokemonByName: builder.query({
      query: (name) => `pokemon/${name.toLowerCase()}`,
    }),
    getPokemonTypes: builder.query({
      query: () => 'type',
    }),
    getPokemonsByType: builder.query({
      query: (type) => `type/${type}`,
    }),
    getPokemonDetailsFromUrl: builder.query({
      query: (url) => url,
    })
  }),
});

export const {
  useGetPokemonsQuery,
  useGetPokemonByNameQuery,
  useGetPokemonTypesQuery,
  useGetPokemonsByTypeQuery,
  useGetPokemonDetailsFromUrlQuery,
} = pokemonApi;
