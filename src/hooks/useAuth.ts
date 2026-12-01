/** Access the logged-in user anywhere: const { user, isAdmin, login, logout } = useAuth(); */
import { useContext } from 'react';
import { AuthContext, type AuthContextValue } from '../context/authContext';

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
