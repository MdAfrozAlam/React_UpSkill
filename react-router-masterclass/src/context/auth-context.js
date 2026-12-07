import { createContext } from 'react';

// Created ONCE, at module level, and shared by AuthProvider and useAuth.
export const AuthContext = createContext(null);
