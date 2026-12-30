import { useEffect, useState } from 'react';

const AUTH_EVENT = 'bazzar-buddy-auth-change';

export const isAuthenticated = () => {
  const token = localStorage.getItem("bazzar_buddy_token");
  const user_id = localStorage.getItem("bazzar_buddy_user_id");
  return { user: token !== null && user_id !== null };
};

export const clearAuth = () => {
  localStorage.removeItem('bazzar_buddy_token');
  localStorage.removeItem('bazzar_buddy_user_id');
  localStorage.removeItem('bazzar_buddy_user_account');
  localStorage.removeItem('bazzar_buddy_user_name');
  localStorage.removeItem('bazzar_buddy_username');
  notifyAuthChange();
};

export const notifyAuthChange = () => {
  window.dispatchEvent(new Event(AUTH_EVENT));
};

export const useAuth = () => {
  const [authenticated, setAuthenticated] = useState(() => isAuthenticated().user);

  useEffect(() => {
    const update = () => setAuthenticated(isAuthenticated().user);
    window.addEventListener(AUTH_EVENT, update);
    window.addEventListener('storage', update);
    return () => {
      window.removeEventListener(AUTH_EVENT, update);
      window.removeEventListener('storage', update);
    };
  }, []);

  return authenticated;
};
