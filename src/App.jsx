import { useState } from 'react';
import Navbar from './components/Navbar';
import TypeFilter from './components/TypeFilter';
import PokemonList from './components/PokemonList';
import PokemonModal from './components/PokemonModal';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState(null);
  const [showFavorites, setShowFavorites] = useState(false);
  const [selectedPokemon, setSelectedPokemon] = useState(null);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-rose-500/30">
      <Navbar 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm} 
        showFavorites={showFavorites} 
        setShowFavorites={setShowFavorites} 
      />
      
      {/* Decorative background element */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-rose-200/50 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-200/50 blur-[120px]"></div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 relative z-10">
        
        {/* Only show Type Filter if we aren't exclusively showing favorites */}
        <AnimatePresence>
          {!showFavorites && (
            <motion.section 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="glass-panel text-slate-800 rounded-2xl w-full overflow-hidden"
            >
              <TypeFilter 
                selectedType={selectedType}
                setSelectedType={setSelectedType}
              />
            </motion.section>
          )}
        </AnimatePresence>

        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-700 to-slate-900">
              {showFavorites 
                ? 'Your Favorites' 
                : selectedType 
                  ? `${selectedType.charAt(0).toUpperCase() + selectedType.slice(1)} Pokémon`
                  : searchTerm 
                    ? 'Search Results'
                    : 'All Pokémon'}
            </h2>
          </div>

          <PokemonList 
            searchTerm={searchTerm}
            selectedType={selectedType}
            showFavorites={showFavorites}
            onPokemonClick={setSelectedPokemon}
          />
        </section>

      </main>

      <AnimatePresence>
        {selectedPokemon && (
          <PokemonModal 
            pokemon={selectedPokemon} 
            onClose={() => setSelectedPokemon(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
