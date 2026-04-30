import { Search, Heart, LogIn, LogOut } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ searchTerm, setSearchTerm }) {
  const favorites = useSelector(state => state.favorites.favorites);
  const { user, loginWithProvider, logout, isAuthenticating } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const showFavorites = pathname === '/favorites';

  return (
    <nav className="sticky top-0 z-40 w-full glass-panel border-b border-slate-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex-shrink-0 outline-none">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 cursor-pointer" 
          >
            <div className="bg-red-500 w-8 h-8 rounded-full border-2 border-slate-300 flex items-center justify-center relative overflow-hidden shadow-lg">
              <div className="absolute top-0 left-0 w-full h-1/2 bg-red-500"></div>
              <div className="absolute bottom-0 left-0 w-full h-1/2 bg-white"></div>
              <div className="absolute top-1/2 left-0 w-full h-[2px] bg-slate-800 -translate-y-1/2"></div>
              <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-white rounded-full border-[2px] border-slate-800 -translate-x-1/2 -translate-y-1/2 z-10"></div>
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-rose-600 tracking-tight">
              Pokédex Lite
            </span>
          </motion.div>
          </Link>

          <div className="flex flex-1 items-center justify-center px-6 max-w-lg">
            <div className="w-full relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-red-500 transition-colors">
                <Search size={18} />
              </div>
              <input
                type="text"
                placeholder="Search Pokémon..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-full leading-5 bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 focus:bg-white transition-all duration-300 shadow-sm sm:text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={() => navigate(showFavorites ? '/' : '/favorites')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${showFavorites ? 'bg-rose-100 text-rose-600 border border-rose-300' : 'text-slate-600 hover:bg-slate-100 border border-transparent hover:border-slate-200'}`}
            >
              <Heart size={20} className={showFavorites ? 'fill-rose-500' : ''} />
              <span className="hidden lg:inline font-medium">Favorites</span>
              <AnimatePresence>
                {favorites.length > 0 && (
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="bg-rose-500 text-white text-xs font-bold px-2 py-0.5 rounded-full min-w-[20px] text-center"
                  >
                    {favorites.length}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {user ? (
              <div className="flex items-center gap-2 pl-3 border-l border-slate-200">
                <img src={user.avatar} alt="Avatar" className="w-8 h-8 rounded-full border border-slate-200 bg-slate-100" />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={logout}
                  className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-full transition-colors"
                  title="Logout"
                >
                  <LogOut size={18} />
                </motion.button>
              </div>
            ) : (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => loginWithProvider('github')}
                  disabled={isAuthenticating}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition-colors shadow-md disabled:opacity-70 font-medium text-sm"
                >
                  {isAuthenticating ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <LogIn size={16} />
                  )}
                  <span className="hidden sm:inline">{isAuthenticating ? 'Logging in...' : 'Sign In'}</span>
                </motion.button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
