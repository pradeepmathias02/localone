import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { apiRequest } from '../api/client';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const bootstrap = async () => {
      const token = localStorage.getItem('token');
      if (!token) return setLoading(false);

      try {
        const result = await apiRequest('/auth/me');
        setUser(result.user);
      } catch {
        localStorage.removeItem('token');
      } finally {
        setLoading(false);
      }
    };

    bootstrap();
  }, []);

  const loginWithToken = (token, profile) => {
    localStorage.setItem('token', token);
    setUser(profile);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  const value = useMemo(() => ({ user, loading, loginWithToken, logout }), [user, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
};
