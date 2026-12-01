/**
 * Notification service.
 * pushNotification is called by the other services (claims, chats); pages
 * only read and mark notifications as read.
 */
import type { ID, Notification, NotificationType } from '../types';
import { db, delay, newId, now } from './db';

export function pushNotification(userId: ID, type: NotificationType, referenceId: ID): void {
  db.notifications.push({ id: newId('n'), userId, type, referenceId, read: false, createdAt: now() });
}

export function getNotifications(userId: ID): Promise<Notification[]> {
  return delay(
    db.notifications.filter((n) => n.userId === userId).sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
  );
}

export function markNotificationRead(id: ID): Promise<void> {
  const n = db.notifications.find((x) => x.id === id);
  if (n) n.read = true;
  return delay(undefined, 50);
}

export function markAllNotificationsRead(userId: ID): Promise<void> {
  db.notifications.filter((n) => n.userId === userId).forEach((n) => (n.read = true));
  return delay(undefined, 50);
}
