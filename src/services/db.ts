/**
 * In-memory mock database.
 *
 * Loads the JSON files in src/data once and keeps them in memory, so things
 * you create while testing (posts, claims, messages) stay until you refresh
 * the page.
 *
 * ONLY files inside src/services may import this. Pages and components must
 * call the service functions instead. When the real backend arrives, we
 * replace the services and no page has to change.
 */
import type {
  Category, Chat, Claim, Item, Location, Message, Notification, Report, User,
} from '../types';

import usersJson from '../data/users.json';
import categoriesJson from '../data/categories.json';
import locationsJson from '../data/locations.json';
import itemsJson from '../data/items.json';
import claimsJson from '../data/claims.json';
import chatsJson from '../data/chats.json';
import messagesJson from '../data/messages.json';
import notificationsJson from '../data/notifications.json';
import reportsJson from '../data/reports.json';

// structuredClone so edits never touch the imported JSON itself
export const db = {
  users: structuredClone(usersJson) as User[],
  categories: structuredClone(categoriesJson) as Category[],
  locations: structuredClone(locationsJson) as Location[],
  items: structuredClone(itemsJson) as Item[],
  claims: structuredClone(claimsJson) as Claim[],
  chats: structuredClone(chatsJson) as Chat[],
  messages: structuredClone(messagesJson) as Message[],
  notifications: structuredClone(notificationsJson) as Notification[],
  reports: structuredClone(reportsJson) as Report[],
};

/** Fakes network latency so loading states get built and tested. */
export function delay<T>(value: T, ms = 300): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(structuredClone(value)), ms));
}

/** Simple unique id for new mock records. */
export function newId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

export const now = () => new Date().toISOString();
