/**
 * Chat service: chat list, messages, and locking a chat once the item is returned.
 * Used by: Chat list, Chat thread, Navbar unread badge.
 */
import type { Chat, ID, Message } from '../types';
import { db, delay, newId, now } from './db';
import { pushNotification } from './notifications';

export function getChatsForUser(userId: ID): Promise<Chat[]> {
  return delay(db.chats.filter((c) => c.participantIds.includes(userId)));
}

export function getChatById(chatId: ID): Promise<Chat | undefined> {
  return delay(db.chats.find((c) => c.id === chatId));
}

export function getMessages(chatId: ID): Promise<Message[]> {
  return delay(
    db.messages.filter((m) => m.chatId === chatId).sort((a, b) => a.createdAt.localeCompare(b.createdAt)),
  );
}

export function sendMessage(chatId: ID, senderId: ID, body: string): Promise<Message> {
  const chat = db.chats.find((c) => c.id === chatId);
  if (!chat) return Promise.reject(new Error('Chat not found'));
  if (chat.status === 'locked') return Promise.reject(new Error('This chat is locked'));

  const message: Message = { id: newId('m'), chatId, senderId, body, createdAt: now(), readBy: [senderId] };
  db.messages.push(message);
  const other = chat.participantIds.find((p) => p !== senderId);
  if (other) pushNotification(other, 'new_message', chatId);
  return delay(message);
}

export function markChatRead(chatId: ID, userId: ID): Promise<void> {
  db.messages
    .filter((m) => m.chatId === chatId && !m.readBy.includes(userId))
    .forEach((m) => m.readBy.push(userId));
  return delay(undefined, 50);
}

/** FR-20: unread count across all of a user's chats. */
export function getUnreadCount(userId: ID): Promise<number> {
  const myChatIds = new Set(db.chats.filter((c) => c.participantIds.includes(userId)).map((c) => c.id));
  return delay(db.messages.filter((m) => myChatIds.has(m.chatId) && !m.readBy.includes(userId)).length, 50);
}

/** FR-21: mark the item returned and lock its chat. */
export function markReturned(chatId: ID): Promise<void> {
  const chat = db.chats.find((c) => c.id === chatId);
  if (!chat) return Promise.reject(new Error('Chat not found'));
  chat.status = 'locked';
  const item = db.items.find((i) => i.id === chat.itemId);
  if (item) item.status = 'returned';
  return delay(undefined);
}
