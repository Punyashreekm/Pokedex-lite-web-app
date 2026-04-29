import { createContext, useContext, useState, useEffect } from 'react';

// This is a minimal proof-of-concept for OAuth integration
const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('mockOAuthUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const loginWithProvider = (provider) => {
    setIsAuthenticating(true);
    // Simulate an OAuth redirect and callback process
    setTimeout(() => {
        const mockUser = { 
          name: "Ash Ketchum", 
          email: "ash@pallet-town.com", 
          provider: provider,
          // Using a Pikachu sprite as an avatar
          avatar: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png" 
        };
        setUser(mockUser);
        localStorage.setItem('mockOAuthUser', JSON.stringify(mockUser));
        setIsAuthenticating(false);
    }, 1200);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('mockOAuthUser');
  };

  return (
    <AuthContext.Provider value={{ user, loginWithProvider, logout, isAuthenticating }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
