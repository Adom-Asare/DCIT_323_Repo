/**
 * Lookup service: categories, locations and users.
 * Used by: forms and filters (dropdowns), item cards, admin pages.
 */
import type { Category, ID, Location, User } from '../types';
import { db, delay } from './db';

export const getCategories = (): Promise<Category[]> => delay(db.categories, 100);
export const getLocations = (): Promise<Location[]> => delay(db.locations, 100);

export const getUsers = (): Promise<User[]> => delay(db.users);
export const getUserById = (id: ID): Promise<User | undefined> => delay(db.users.find((u) => u.id === id));

// Sync helpers for showing names in lists without an extra loading state.
export const categoryName = (id: ID) => db.categories.find((c) => c.id === id)?.name ?? 'Unknown';
export const locationName = (id: ID) => db.locations.find((l) => l.id === id)?.name ?? 'Unknown';
export const userName = (id: ID) => db.users.find((u) => u.id === id)?.name ?? 'Unknown user';
