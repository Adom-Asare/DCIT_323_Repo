/**
 * Claim service: sending, accepting and rejecting claims.
 * Accepting a claim also opens the chat (FR-19) and notifies the claimant.
 * Used by: Claim page, Claims inbox, Profile.
 */
import type { Chat, Claim, ID } from '../types';
import { db, delay, newId, now } from './db';
import { pushNotification } from './notifications';

/** Claims other people made on items I posted. */
export function getClaimsReceived(userId: ID): Promise<Claim[]> {
  const myItemIds = new Set(db.items.filter((i) => i.posterId === userId).map((i) => i.id));
  return delay(db.claims.filter((c) => myItemIds.has(c.itemId)));
}

/** Claims I made on other people's items. */
export function getClaimsSent(userId: ID): Promise<Claim[]> {
  return delay(db.claims.filter((c) => c.claimantId === userId));
}

export function createClaim(input: { itemId: ID; claimantId: ID; message: string; verificationAnswer?: string }): Promise<Claim> {
  const claim: Claim = { ...input, id: newId('cl'), status: 'pending', createdAt: now() };
  db.claims.push(claim);
  const item = db.items.find((i) => i.id === input.itemId);
  if (item) pushNotification(item.posterId, 'claim_received', claim.id);
  return delay(claim);
}

export function acceptClaim(claimId: ID): Promise<{ claim: Claim; chat: Chat }> {
  const claim = db.claims.find((c) => c.id === claimId);
  const item = claim && db.items.find((i) => i.id === claim.itemId);
  if (!claim || !item) return Promise.reject(new Error('Claim not found'));

  claim.status = 'accepted';
  claim.respondedAt = now();
  item.status = 'claim_accepted';

  const chat: Chat = {
    id: newId('ch'),
    itemId: item.id,
    claimId: claim.id,
    participantIds: [item.posterId, claim.claimantId],
    status: 'open',
    createdAt: now(),
  };
  db.chats.push(chat);
  pushNotification(claim.claimantId, 'claim_accepted', claim.id);
  return delay({ claim, chat });
}

export function rejectClaim(claimId: ID): Promise<Claim> {
  const claim = db.claims.find((c) => c.id === claimId);
  if (!claim) return Promise.reject(new Error('Claim not found'));
  claim.status = 'rejected';
  claim.respondedAt = now();
  pushNotification(claim.claimantId, 'claim_rejected', claim.id);
  return delay(claim);
}
