import { useState } from 'react';
import { AuthContext } from './auth-context';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem('router-user');
      return storedUser ? JSON.parse(storedUser) : null;
    } catch {
      return null;
    }
  });

  const login = (email) => {
    // Demo authentication only
    const loggedInUser = {
      name: email.split('@')[0],
      email
    };

    setUser(loggedInUser);

    localStorage.setItem(
      'router-user',
      JSON.stringify(loggedInUser)
    );
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('router-user');
  };

  const isAuthenticated = Boolean(user);

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

