import { useState, useMemo, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useGetPokemonsQuery, useGetPokemonsByTypeQuery } from '../store/api/pokemonApi';
import PokemonCard from './PokemonCard';
import { motion, AnimatePresence } from 'framer-motion';

export default function PokemonList({ 
  searchTerm, 
  selectedType, 
  showFavorites, 
  onPokemonClick 
}) {
  const [page, setPage] = useState(0);
  const itemsPerPage = 20;
  
  // Reset page when filters change
  useEffect(() => {
    setPage(0);
  }, [searchTerm, selectedType, showFavorites]);

  const favorites = useSelector(state => state.favorites.favorites);

  // APIs
  const { data: paginatedData, isLoading: isLoadingPaginated, isFetching: isFetchingPaginated } = 
    useGetPokemonsQuery({ offset: page * itemsPerPage, limit: itemsPerPage }, {
      skip: selectedType !== null || showFavorites || searchTerm.length > 0
    });

  const { data: typeData, isLoading: isLoadingType } = 
    useGetPokemonsByTypeQuery(selectedType, { skip: selectedType === null });

  const { data: searchData, isLoading: isLoadingSearch } = 
    useGetPokemonsQuery({ offset: 0, limit: 1000 }, {
      skip: searchTerm.length === 0 || showFavorites || selectedType !== null
    });

  // Filter list
  const finalList = useMemo(() => {
    let list = [];

    if (showFavorites) {
      list = favorites;
    } else if (selectedType) {
      list = typeData?.pokemon?.map(p => p.pokemon) || [];
    } else if (searchTerm.length > 0) {
      list = searchData?.results || [];
    } else {
      list = paginatedData?.results || [];
    }

    if (searchTerm.length > 0 && !showFavorites && !selectedType) {
      list = list.filter(p => p.name.includes(searchTerm.toLowerCase()));
    } else if (searchTerm.length > 0) {
      list = list.filter(p => p.name.includes(searchTerm.toLowerCase()));
    }

    return list;
  }, [paginatedData, typeData, searchData, favorites, showFavorites, selectedType, searchTerm]);

  // Client-side pagination
  const isClientSidePagination = showFavorites || selectedType !== null || searchTerm.length > 0;
  const totalItems = isClientSidePagination ? finalList.length : (paginatedData?.count || 0);
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const currentDisplayList = isClientSidePagination 
    ? finalList.slice(page * itemsPerPage, (page + 1) * itemsPerPage)
    : finalList;

  const isLoading = isLoadingPaginated || isLoadingType || isLoadingSearch;

  if (isLoading && page === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="w-16 h-16 border-4 border-slate-200 border-t-red-500 rounded-full animate-spin mb-4"></div>
        <p className="text-slate-500 font-medium animate-pulse">Catching 'em all...</p>
      </div>
    );
  }

  if (currentDisplayList.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center py-20 text-center"
      >
        <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-4">
          <span className="text-4xl filter grayscale opacity-50">🔍</span>
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">No Pokémon Found</h3>
        <p className="text-slate-500 max-w-sm">
          We couldn't find any Pokémon matching your criteria. Try adjusting your search or filters.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="pb-12">
      <motion.div 
        layout
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6"
      >
        <AnimatePresence mode="popLayout">
          {currentDisplayList.map((pokemon) => (
            <PokemonCard 
              key={pokemon.name} 
              pokemon={pokemon} 
              onClick={onPokemonClick} 
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {totalPages > 1 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-12 flex items-center justify-center gap-4"
        >
          <button
            onClick={() => setPage(p => Math.max(0, p - 1))}
            disabled={page === 0 || isFetchingPaginated}
            className="px-6 py-2.5 rounded-full bg-white text-slate-800 font-medium hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 border border-slate-200 shadow-sm"
          >
            Previous
          </button>
          
          <span className="text-slate-600 font-medium bg-white px-4 py-1 rounded-full border border-slate-200 shadow-sm">
            Page {page + 1} of {totalPages || 1}
          </span>
          
          <button
            onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
            disabled={page >= totalPages - 1 || isFetchingPaginated}
            className="px-6 py-2.5 rounded-full bg-white text-slate-800 font-medium hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 border border-slate-200 shadow-sm"
          >
            Next
          </button>
        </motion.div>
      )}
    </div>
  );
}
