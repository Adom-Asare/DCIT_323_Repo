/**
 * Holds the logged-in user for the whole app.
 *
 * Usage in any component:
 *   const { user, login, logout } = useAuth();   // from src/hooks/useAuth
 *
 * The user is remembered in localStorage so a page refresh keeps you logged in.
 * Mock only: swapped for real sessions when the backend arrives.
 */
import { useState, type ReactNode } from 'react';
import type { User } from '../types';
import * as authService from '../services/auth';
import { AuthContext, type AuthContextValue } from './authContext';
const STORAGE_KEY = 'homing.user';

function loadUser(): User | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

function saveUser(user: User | null) {
  try {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // storage unavailable (private mode etc.): stay logged in for this tab only
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(loadUser);

  const value: AuthContextValue = {
    user,
    isAdmin: user?.role === 'admin',
    async login(email) {
      const u = await authService.login(email);
      setUser(u);
      saveUser(u);
    },
    async register(name, email) {
      const u = await authService.register(name, email);
      setUser(u);
      saveUser(u);
    },
    logout() {
      setUser(null);
      saveUser(null);
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

