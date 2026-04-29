import { useGetPokemonTypesQuery } from '../store/api/pokemonApi';

export default function TypeFilter({ selectedType, setSelectedType }) {
  const { data, isLoading } = useGetPokemonTypesQuery();

  if (isLoading) return (
    <div className="flex gap-2 p-4 overflow-x-auto no-scrollbar animate-pulse">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="min-w-[80px] h-8 bg-slate-200 rounded-full"></div>
      ))}
    </div>
  );

  const types = data?.results?.map(t => t.name) || [];
  
  // Filter out unknown and shadow types as they usually don't have many pokemon or valid artwork
  const validTypes = types.filter(t => t !== 'unknown' && t !== 'shadow');

  return (
    <div className="flex gap-2 p-4 overflow-x-auto no-scrollbar scroll-smooth">
      <button
        onClick={() => setSelectedType(null)}
        className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
          selectedType === null
            ? 'bg-slate-800 text-white shadow-md scale-105'
            : 'bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-800 border border-slate-200'
        }`}
      >
        All Types
      </button>
      
      {validTypes.map(type => (
        <button
          key={type}
          onClick={() => setSelectedType(type === selectedType ? null : type)}
          className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap capitalize transition-all duration-300 ${
            selectedType === type
              ? `bg-slate-800 text-white shadow-md scale-105 ring-2 ring-[var(--color-type-${type})] ring-offset-2 ring-offset-white`
              : `bg-slate-100 text-slate-500 hover:bg-slate-200 border border-slate-200 hover:border-[var(--color-type-${type})]/50 hover:text-slate-800`
          }`}
          style={{
             color: selectedType === type ? 'white' : '',
             backgroundColor: selectedType === type ? `var(--color-type-${type})` : '',
             textShadow: selectedType === type ? '0px 1px 2px rgba(0,0,0,0.5)' : ''
          }}
        >
          {type}
        </button>
      ))}
    </div>
  );
}
