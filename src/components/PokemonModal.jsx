import { X, Activity, Shield, Sword, Zap, Heart as HeartIcon } from 'lucide-react';
import { useGetPokemonByNameQuery } from '../store/api/pokemonApi';
import { motion } from 'framer-motion';

const STATUS_ICONS = {
  hp: HeartIcon,
  attack: Sword,
  defense: Shield,
  'special-attack': Sword,
  'special-defense': Shield,
  speed: Zap,
};

const STAT_COLORS = {
  hp: 'text-rose-500 bg-rose-500/20',
  attack: 'text-orange-500 bg-orange-500/20',
  defense: 'text-blue-500 bg-blue-500/20',
  'special-attack': 'text-amber-500 bg-amber-500/20',
  'special-defense': 'text-indigo-500 bg-indigo-500/20',
  speed: 'text-emerald-500 bg-emerald-500/20',
};

export default function PokemonModal({ pokemon, onClose }) {
  const { data: details, isLoading } = useGetPokemonByNameQuery(pokemon.name);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 backdrop-blur-md bg-slate-900/40">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0" 
        onClick={onClose}
      ></motion.div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        
        {/* Header Ribbon */}
        {details && (
          <div 
            className="absolute top-0 left-0 w-full h-32 opacity-20"
            style={{ backgroundColor: `var(--color-type-${details.types[0].type.name})` }}
          ></div>
        )}

        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-white/50 hover:bg-slate-100 text-slate-600 hover:text-slate-900 rounded-full transition-colors backdrop-blur-sm border border-slate-200 shadow-sm"
        >
          <X size={24} />
        </button>

        {isLoading ? (
          <div className="flex-1 flex items-center justify-center min-h-[400px]">
            <div className="w-16 h-16 border-4 border-slate-200 border-t-red-500 rounded-full animate-spin"></div>
          </div>
        ) : details ? (
          <div className="flex flex-col md:flex-row flex-1 overflow-y-auto z-10">
            
            {/* Left Column / Top Section - Image & Badges */}
            <div className="relative w-full md:w-2/5 p-8 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-slate-200 bg-slate-50/50">
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.1 }}
                className="relative z-10 w-48 h-48 mb-6 drop-shadow-xl"
              >
                <img 
                  src={details.sprites.other['official-artwork'].front_default || details.sprites.front_default} 
                  alt={details.name}
                  className="w-full h-full object-contain drop-shadow-xl filter"
                />
              </motion.div>
              
              <h2 className="text-3xl font-black text-slate-800 capitalize mb-2 text-center drop-shadow-sm">
                {details.name.replace('-', ' ')}
              </h2>
              <p className="text-slate-500 font-bold mb-4">Nº {String(details.id).padStart(4, '0')}</p>
              
              <div className="flex flex-wrap gap-2 justify-center">
                {details.types.map((t, index) => (
                  <motion.span 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + (index * 0.1) }}
                    key={t.type.name}
                    className="px-4 py-1.5 rounded-full text-sm font-bold text-white shadow-md uppercase tracking-wider"
                    style={{ backgroundColor: `var(--color-type-${t.type.name})`, textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}
                  >
                    {t.type.name}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Right Column / Bottom Section - Stats & Details */}
            <div className="w-full md:w-3/5 p-6 md:p-8 space-y-8 bg-white">
              
              {/* Physical Traits */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 shadow-sm">
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Height</p>
                  <p className="text-xl font-medium text-slate-800">{details.height / 10} m</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 shadow-sm">
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Weight</p>
                  <p className="text-xl font-medium text-slate-800">{details.weight / 10} kg</p>
                </div>
              </div>

              {/* Abilities */}
              <div>
                <h3 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
                  <Activity size={20} className="text-rose-500"/> Abilities
                </h3>
                <div className="flex flex-wrap gap-2">
                  {details.abilities.map((a) => (
                    <span 
                      key={a.ability.name}
                      className="px-3 py-1 bg-white border border-slate-200 shadow-sm rounded-lg text-slate-700 capitalize text-sm font-medium"
                    >
                      {a.ability.name.replace('-', ' ')}
                      {a.is_hidden && <span className="ml-1 text-rose-500 text-xs font-bold">(Hidden)</span>}
                    </span>
                  ))}
                </div>
              </div>

              {/* Base Stats */}
              <div>
                <h3 className="text-lg font-bold text-slate-800 mb-4">Base Stats</h3>
                <div className="space-y-4">
                  {details.stats.map((s, index) => {
                    const StatIcon = STATUS_ICONS[s.stat.name] || Activity;
                    const styleClass = STAT_COLORS[s.stat.name] || 'text-slate-500 bg-slate-500/20';
                    const percentage = Math.min((s.base_stat / 255) * 100, 100);
                    
                    return (
                      <div key={s.stat.name} className="flex items-center gap-4">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${styleClass} shadow-sm`}>
                          <StatIcon size={14} />
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between mb-1">
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                              {s.stat.name.replace('-', ' ')}
                            </span>
                            <span className="text-xs font-bold text-slate-800">{s.base_stat}</span>
                          </div>
                          <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden shadow-inner">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${percentage}%` }}
                              transition={{ duration: 1, delay: 0.3 + (index * 0.1), type: "spring" }}
                              className={`h-full rounded-full ${styleClass.split(' ')[0].replace('text', 'bg')}`}
                            ></motion.div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          </div>
        ) : (
          <div className="p-8 text-center text-rose-500 font-medium">Failed to load Pokémon details.</div>
        )}
      </motion.div>
    </div>
  );
}
