import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../api/axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  /**
   * Decode activeRole from the JWT payload (middle segment).
   * We avoid a separate localStorage key — the token is the source of truth.
   */
  const decodeActiveRole = (jwtToken) => {
    try {
      const payload = JSON.parse(atob(jwtToken.split('.')[1]));
      return payload.activeRole || null;
    } catch {
      return null;
    }
  };

  const fetchCurrentUser = useCallback(async (storedToken) => {
    try {
      const res = await api.get('/api/auth/me');
      const activeRole = decodeActiveRole(storedToken);
      setUser({ ...res.data.user, activeRole });
    } catch {
      logout();
    }
  }, []);

  useEffect(() => {
    const storedToken = localStorage.getItem('foodbridge_token');
    if (storedToken) {
      setToken(storedToken);
      fetchCurrentUser(storedToken).finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = (newToken, userData) => {
    localStorage.setItem('foodbridge_token', newToken);
    setToken(newToken);
    const activeRole = decodeActiveRole(newToken);
    setUser({ ...userData, activeRole });
  };

  const logout = () => {
    localStorage.removeItem('foodbridge_token');
    setToken(null);
    setUser(null);
  };

  const updateUser = (updatedUser) => {
    setUser(updatedUser);
  };

  // Switch role: call backend to get new token with new activeRole
  const switchRole = async (newRole) => {
    const res = await api.put('/api/auth/select-role', { role: newRole });
    const { token: newToken, user: updatedUser } = res.data;
    login(newToken, updatedUser);
    return updatedUser;
  };

  return (
    <AuthContext.Provider
      value={{ user, token, loading, login, logout, fetchCurrentUser, updateUser, switchRole }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

export default AuthContext;
