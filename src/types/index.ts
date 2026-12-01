/**
 * Shared data types for Homing.
 *
 * Everyone uses these types. Do not create your own versions of these shapes
 * in your pages. If a type needs to change, change it here in its own PR so
 * the whole team sees it.
 *
 * All dates are ISO 8601 strings, e.g. "2026-12-01T10:30:00.000Z".
 */

export type ID = string;

// ---------- Users ----------

export type UserRole = 'user' | 'admin';
export type UserStatus = 'active' | 'suspended';

export interface User {
  id: ID;
  name: string;
  email: string;
  avatarUrl?: string;
  role: UserRole;
  status: UserStatus;
  createdAt: string;
  // No password field on purpose. Passwords never live in frontend data.
}

// ---------- Lookups ----------

export interface Category {
  id: ID;
  name: string;
  icon: string; // emoji for now; swapped for the icon set from the style guide
  isSensitive: boolean; // ID cards, bank cards etc. trigger the "blur personal details" prompt (FR-09)
}

export interface Location {
  id: ID;
  name: string; // e.g. "Balme Library", "JQB", "Commonwealth Hall"
}

// ---------- Items ----------

export type ItemType = 'lost' | 'found';

export type ItemStatus =
  | 'open' // visible and claimable
  | 'claim_accepted' // poster accepted a claim; handover in progress
  | 'returned' // item is back with its owner
  | 'archived' // expired after 30 days (FR-10)
  | 'removed'; // taken down by an admin (FR-24)

export interface Item {
  id: ID;
  type: ItemType;
  title: string;
  description: string;
  categoryId: ID;
  locationId: ID;
  locationDetail?: string; // e.g. "2nd floor, near the printers"
  dateLostOrFound: string;
  photos: string[]; // 1 to 3 image URLs
  status: ItemStatus;
  posterId: ID;
  handedInTo?: string; // found items only, e.g. "Security office" (FR-08)
  /**
   * Found items only. The question claimants must answer (FR-16).
   * Only the QUESTION is stored. The finder judges the answer themselves,
   * so the real answer is never sitting in our data.
   */
  verificationQuestion?: string;
  createdAt: string;
  expiresAt: string;
}

// ---------- Claims ----------

export type ClaimStatus = 'pending' | 'accepted' | 'rejected' | 'withdrawn';

export interface Claim {
  id: ID;
  itemId: ID;
  claimantId: ID;
  message: string;
  verificationAnswer?: string; // the claimant's answer to item.verificationQuestion
  status: ClaimStatus;
  createdAt: string;
  respondedAt?: string;
}

// ---------- Chat ----------

export type ChatStatus = 'open' | 'locked';

export interface Chat {
  id: ID;
  itemId: ID;
  claimId: ID; // a chat only exists after a claim is accepted (FR-19)
  participantIds: [ID, ID]; // [poster, claimant]
  status: ChatStatus; // locked once the item is returned (FR-21)
  createdAt: string;
}

export interface Message {
  id: ID;
  chatId: ID;
  senderId: ID;
  body: string;
  createdAt: string;
  readBy: ID[];
}

// ---------- Notifications ----------

export type NotificationType =
  | 'claim_received'
  | 'claim_accepted'
  | 'claim_rejected'
  | 'new_message'
  | 'item_expiring';

export interface Notification {
  id: ID;
  userId: ID;
  type: NotificationType;
  referenceId: ID; // the item, claim or chat this notification points to
  read: boolean;
  createdAt: string;
}

// ---------- Reports ----------

export type ReportTargetType = 'item' | 'user' | 'message';
export type ReportReason = 'spam' | 'fake_claim' | 'inappropriate' | 'scam' | 'other';
export type ReportStatus = 'open' | 'dismissed' | 'actioned';

export interface Report {
  id: ID;
  reporterId: ID;
  targetType: ReportTargetType;
  targetId: ID;
  reason: ReportReason;
  details?: string;
  status: ReportStatus;
  createdAt: string;
  resolvedBy?: ID; // admin who handled it
}

// ---------- Filters ----------

export interface ItemFilters {
  type?: ItemType;
  query?: string;
  categoryId?: ID;
  locationId?: ID;
  status?: ItemStatus;
  from?: string; // ISO date
  to?: string; // ISO date
}
