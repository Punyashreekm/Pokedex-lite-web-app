import { useMemo, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  useGetPokemonsQuery,
  useGetPokemonsByTypeQuery,
} from "../store/api/pokemonApi";
import PokemonCard from "./PokemonCard";
import { motion, AnimatePresence } from "framer-motion";

export default function PokemonList({
  searchTerm,
  selectedType,
  showFavorites,
  onPokemonClick,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const itemsPerPage = 20;

  const page1Based = useMemo(() => {
    const raw = parseInt(searchParams.get("page") ?? "1", 10);
    if (Number.isNaN(raw) || raw < 1) return 1;
    return raw;
  }, [searchParams]);

  const page = page1Based - 1;
  const offset = page * itemsPerPage;

  const filtersMounted = useRef(false);
  useEffect(() => {
    if (!filtersMounted.current) {
      filtersMounted.current = true;
      return;
    }
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.set("page", "1");
        return next;
      },
      { replace: true }
    );
  }, [searchTerm, selectedType, showFavorites, setSearchParams]);

  const favorites = useSelector((state) => state.favorites.favorites);

  // APIs
  const {
    data: paginatedData,
    isLoading: isLoadingPaginated,
    isFetching: isFetchingPaginated,
  } = useGetPokemonsQuery(
    { offset, limit: itemsPerPage },
    {
      skip: selectedType !== null || showFavorites || searchTerm.length > 0,
    }
  );

  const { data: typeData, isLoading: isLoadingType } =
    useGetPokemonsByTypeQuery(selectedType, { skip: selectedType === null });

  const { data: searchData, isLoading: isLoadingSearch } = useGetPokemonsQuery(
    { offset: 0, limit: 1000 },
    {
      skip: searchTerm.length === 0 || showFavorites || selectedType !== null,
    }
  );

  // Filter list
  const finalList = useMemo(() => {
    let list;
    if (showFavorites) {
      list = favorites;
    } else if (selectedType) {
      list = typeData?.pokemon?.map((p) => p.pokemon) || [];
    } else if (searchTerm.length > 0) {
      list = searchData?.results || [];
    } else {
      list = paginatedData?.results || [];
    }

    if (searchTerm.length > 0) {
      list = list.filter((p) => p.name.includes(searchTerm.toLowerCase()));
    }

    return list;
  }, [
    paginatedData,
    typeData,
    searchData,
    favorites,
    showFavorites,
    selectedType,
    searchTerm,
  ]);

  // Client-side pagination
  const isClientSidePagination =
    showFavorites || selectedType !== null || searchTerm.length > 0;
  const totalItems = isClientSidePagination
    ? finalList.length
    : paginatedData?.count || 0;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  useEffect(() => {
    if (totalPages < 1 || page1Based <= totalPages) return;
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.set("page", String(totalPages));
        return next;
      },
      { replace: true }
    );
  }, [totalPages, page1Based, setSearchParams]);

  const setPageInUrl = (nextPage1Based) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.set("page", String(nextPage1Based));
        return next;
      },
      { replace: true }
    );
  };

  const currentDisplayList = isClientSidePagination
    ? finalList.slice(page * itemsPerPage, (page + 1) * itemsPerPage)
    : finalList;

  const isLoading = isLoadingPaginated || isLoadingType || isLoadingSearch;

  if (isLoading && page === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="w-16 h-16 border-4 border-slate-200 border-t-red-500 rounded-full animate-spin mb-4"></div>
        <p className="text-slate-500 font-medium animate-pulse">
          Catching 'em all...
        </p>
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
        <h3 className="text-xl font-bold text-slate-800 mb-2">
          No Pokémon Found
        </h3>
        <p className="text-slate-500 max-w-sm">
          We couldn't find any Pokémon matching your criteria. Try adjusting
          your search or filters.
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
            onClick={() => setPageInUrl(Math.max(1, page1Based - 1))}
            disabled={page1Based <= 1 || isFetchingPaginated}
            className="px-6 py-2.5 rounded-full bg-white text-slate-800 font-medium hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 border border-slate-200 shadow-sm"
          >
            Previous
          </button>

          <span className="text-slate-600 font-medium bg-white px-4 py-1 rounded-full border border-slate-200 shadow-sm">
            Page {page + 1} of {totalPages || 1}
          </span>

          <button
            onClick={() => setPageInUrl(Math.min(totalPages, page1Based + 1))}
            disabled={page1Based >= totalPages || isFetchingPaginated}
            className="px-6 py-2.5 rounded-full bg-white text-slate-800 font-medium hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 border border-slate-200 shadow-sm"
          >
            Next
          </button>
        </motion.div>
      )}
    </div>
  );
}
