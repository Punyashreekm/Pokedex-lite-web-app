import { Heart } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toggleFavorite } from "../store/slices/favoritesSlice";
import { motion } from "framer-motion";

export default function PokemonCard({ pokemon, onClick }) {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites.favorites);
  const isFavorite = favorites.some((p) => p.name === pokemon.name);

  // Prefer numeric id (list URLs are .../pokemon/25/; favorites may store id from slice)
  const idFromStored =
    typeof pokemon.id === "number" && Number.isFinite(pokemon.id)
      ? String(pokemon.id)
      : null;
  const idFromUrl = pokemon.url?.match(/\/pokemon\/(\d+)(?:\/|$)/)?.[1] ?? null;
  const id = idFromStored ?? idFromUrl;

  const officialArt = id
    ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
    : null;
  const homeSpriteFallback = `https://img.pokemondb.net/sprites/home/normal/${pokemon.name.toLowerCase()}.png`;

  const imageUrl = officialArt ?? homeSpriteFallback;

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    dispatch(toggleFavorite(pokemon));
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="group relative bg-white/70 backdrop-blur-sm border border-slate-200/60 rounded-2xl p-4 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-slate-100/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="pointer-events-none absolute -bottom-8 -right-8 text-8xl font-black text-slate-100 italic select-none">
        #{id?.padStart(3, "0")}
      </div>

      <div className="relative z-0 mb-4 flex aspect-square items-center justify-center drop-shadow-lg">
        <img
          src={imageUrl}
          alt={pokemon.name}
          className="w-40 h-40 object-contain group-hover:scale-110 transition-transform duration-500 ease-out"
          loading="lazy"
          onError={(e) => {
            const el = e.currentTarget;
            if (id && el.src.includes("official-artwork")) {
              el.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
              return;
            }
            if (id && el.src.includes("/sprites/pokemon/") && !el.src.includes("other")) {
              el.src = homeSpriteFallback;
              return;
            }
            el.style.display = "none";
          }}
        />
      </div>

      <div className="relative z-0">
        <span className="text-xs font-bold text-slate-400 tracking-widest mb-1 block">
          Nº {id?.padStart(4, "0")}
        </span>
        <h3 className="text-xl font-bold text-slate-800 capitalize">
          {pokemon.name.replace("-", " ")}
        </h3>
      </div>

      <button
        type="button"
        onClick={() => onClick(pokemon)}
        className="absolute inset-0 z-10 cursor-pointer rounded-2xl border-0 bg-transparent p-0 text-left outline-offset-2"
        aria-label={`Open details for ${pokemon.name}`}
      />

      <div className="absolute top-3 right-3 z-20">
        <motion.button
          type="button"
          whileTap={{ scale: 0.8 }}
          onClick={handleFavoriteClick}
          className="p-2 rounded-full backdrop-blur-md bg-white/60 hover:bg-white/90 shadow-sm transition-colors"
        >
          <Heart
            size={20}
            className={`transition-colors ${
              isFavorite
                ? "fill-rose-500 text-rose-500"
                : "text-slate-400 group-hover:text-slate-500"
            }`}
          />
        </motion.button>
      </div>
    </motion.div>
  );
}
