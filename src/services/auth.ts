/**
 * MOCK auth service. This is NOT real security.
 *
 * Any password is accepted for the demo accounts in src/data/users.json.
 * Real authentication (hashed passwords, sessions) comes with the backend.
 * Never put real passwords in this repo.
 */
import type { User } from '../types';
import { db, delay, newId, now } from './db';

export function login(email: string): Promise<User> {
  const user = db.users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
  if (!user) return Promise.reject(new Error('No account with that email'));
  if (user.status === 'suspended') return Promise.reject(new Error('This account has been suspended'));
  return delay(user);
}

export function register(name: string, email: string): Promise<User> {
  if (db.users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) {
    return Promise.reject(new Error('An account with that email already exists'));
  }
  const user: User = { id: newId('u'), name, email: email.trim(), role: 'user', status: 'active', createdAt: now() };
  db.users.push(user);
  return delay(user);
}

/** FR-03: pretends to send a reset link. */
export function requestPasswordReset(email: string): Promise<void> {
  void email;
  return delay(undefined);
}
