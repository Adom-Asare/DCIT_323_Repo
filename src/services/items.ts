/**
 * Item service: everything to do with lost and found posts.
 * Used by: Home, Browse, Item detail, Post/Edit item, Profile, Admin posts.
 */
import type { ID, Item, ItemFilters } from '../types';
import { db, delay, newId, now } from './db';

const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000;

/** Public list. Removed and archived items are hidden unless a status filter asks for them. */
export function getItems(filters: ItemFilters = {}): Promise<Item[]> {
  const q = filters.query?.trim().toLowerCase();
  const result = db.items
    .filter((i) => (filters.status ? i.status === filters.status : i.status !== 'removed' && i.status !== 'archived'))
    .filter((i) => !filters.type || i.type === filters.type)
    .filter((i) => !filters.categoryId || i.categoryId === filters.categoryId)
    .filter((i) => !filters.locationId || i.locationId === filters.locationId)
    .filter((i) => !filters.from || i.dateLostOrFound >= filters.from)
    .filter((i) => !filters.to || i.dateLostOrFound <= filters.to)
    .filter((i) => !q || `${i.title} ${i.description}`.toLowerCase().includes(q))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return delay(result);
}

/** Admin view: every item, including removed and archived. */
export function getAllItemsForAdmin(): Promise<Item[]> {
  return delay([...db.items].sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
}

export function getItemById(id: ID): Promise<Item | undefined> {
  return delay(db.items.find((i) => i.id === id));
}

export function getItemsByPoster(posterId: ID): Promise<Item[]> {
  return delay(db.items.filter((i) => i.posterId === posterId));
}

export type NewItemInput = Omit<Item, 'id' | 'status' | 'createdAt' | 'expiresAt'>;

export function createItem(input: NewItemInput): Promise<Item> {
  const created = now();
  const item: Item = {
    ...input,
    id: newId('i'),
    status: 'open',
    createdAt: created,
    expiresAt: new Date(Date.parse(created) + THIRTY_DAYS).toISOString(),
  };
  db.items.push(item);
  return delay(item);
}

export function updateItem(id: ID, changes: Partial<Item>): Promise<Item> {
  const item = db.items.find((i) => i.id === id);
  if (!item) return Promise.reject(new Error('Item not found'));
  Object.assign(item, changes);
  return delay(item);
}

export function deleteItem(id: ID): Promise<void> {
  db.items = db.items.filter((i) => i.id !== id);
  return delay(undefined);
}

/** FR-10: renew a post for another 30 days. */
export function renewItem(id: ID): Promise<Item> {
  return updateItem(id, { status: 'open', expiresAt: new Date(Date.now() + THIRTY_DAYS).toISOString() });
}
