/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { apiFetch, getToken, setToken } from '../utils/api';

const AuthContext = createContext(null);

// Identity used to be stored client-side by older versions. It is no longer read;
// remove leftovers so a stale user/account id cannot linger in the browser.
const LEGACY_KEYS = [
  'bazzar_buddy_user_id',
  'bazzar_buddy_user_account',
  'bazzar_buddy_user_name',
  'bazzar_buddy_username',
];
const clearLegacyKeys = () => {
  LEGACY_KEYS.forEach((key) => localStorage.removeItem(key));
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
};

const toUser = (data) => ({
  id: data.id,
  username: data.username,
  first_name: data.first_name,
  last_name: data.last_name,
  email: data.email,
});

// eslint-disable-next-line react/prop-types
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [account, setAccount] = useState(null);
  const [authenticated, setAuthenticated] = useState(() => Boolean(getToken()));
  const [bootLoading, setBootLoading] = useState(() => Boolean(getToken()));

  const clearSession = useCallback(() => {
    setToken(null);
    clearLegacyKeys();
    setUser(null);
    setAccount(null);
    setAuthenticated(false);
  }, []);

  const applyMe = useCallback((data) => {
    if (!data || data.id === undefined) return;
    setUser(toUser(data));
    if (data.account) {
      setAccount(data.account);
    }
    setAuthenticated(true);
  }, []);

  const refreshMe = useCallback(async () => {
    if (!getToken()) {
      clearSession();
      return null;
    }
    try {
      const data = await apiFetch('/user/me/');
      applyMe(data);
      return data;
    } catch (error) {
      if (error.status === 401) {
        clearSession();
      }
      return null;
    }
  }, [applyMe, clearSession]);

  useEffect(() => {
    let cancelled = false;
    clearLegacyKeys();
    const boot = async () => {
      if (!getToken()) {
        setBootLoading(false);
        return;
      }
      const data = await refreshMe();
      if (!cancelled) {
        if (!data) clearSession();
        setBootLoading(false);
      }
    };
    boot();

    const onUnauthorized = () => clearSession();
    window.addEventListener('bazzar-buddy-unauthorized', onUnauthorized);
    return () => {
      cancelled = true;
      window.removeEventListener('bazzar-buddy-unauthorized', onUnauthorized);
    };
  }, [refreshMe, clearSession]);

  const login = useCallback((data) => {
    setToken(data.token);
    applyMe(data);
    setBootLoading(false);
  }, [applyMe]);

  const logout = useCallback(async () => {
    try {
      if (getToken()) {
        await apiFetch('/user/logout/', { method: 'POST' });
      }
    } catch {
      // Even if the server call fails, clear the local session.
    }
    clearSession();
  }, [clearSession]);

  const replaceToken = useCallback((token) => {
    setToken(token);
  }, []);

  const setBalance = useCallback((balance) => {
    if (balance === undefined || balance === null) return;
    setAccount((previous) => (previous ? { ...previous, balance: String(balance) } : previous));
  }, []);

  const updateUser = useCallback((patch) => {
    setUser((previous) => (previous ? { ...previous, ...patch } : previous));
  }, []);

  const value = useMemo(
    () => ({
      user,
      account,
      authenticated,
      bootLoading,
      login,
      logout,
      refreshMe,
      applyMe,
      setBalance,
      updateUser,
      replaceToken,
    }),
    [user, account, authenticated, bootLoading, login, logout, refreshMe, applyMe, setBalance, updateUser, replaceToken],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
