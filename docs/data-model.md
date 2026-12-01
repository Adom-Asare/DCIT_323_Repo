# Data model

The real definitions live in [`src/types/index.ts`](../src/types/index.ts). This page explains them in plain English.

## The main objects

| Object | What it is | Mock file |
|---|---|---|
| **User** | Anyone with an account. `role` is `user` or `admin`; `status` is `active` or `suspended`. No password field, on purpose. | `users.json` |
| **Item** | A lost or found post. `type` is `lost` or `found`. 1 to 3 photos. | `items.json` |
| **Claim** | "This is mine" / "I found this" request on an item. | `claims.json` |
| **Chat** | A one-to-one conversation, created only when a claim is accepted. | `chats.json` |
| **Message** | One message inside a chat. | `messages.json` |
| **Notification** | Tells a user about a claim or a new message. | `notifications.json` |
| **Report** | A user flagging an item, user or message for admins. | `reports.json` |
| **Category** | e.g. Phones, Keys. `isSensitive` triggers the blur prompt. | `categories.json` |
| **Location** | A campus place, e.g. Balme Library, JQB. | `locations.json` |

## How they connect

- An **Item** belongs to the user who posted it (`posterId`).
- A **Claim** points to an Item (`itemId`) and the user claiming it (`claimantId`).
- When a claim is **accepted**, a **Chat** is created linking the poster and claimant.
- **Messages** belong to a Chat.
- **Notifications** point at a claim or chat through `referenceId`.

## Item status lifecycle

```
open ──(poster accepts a claim)──▶ claim_accepted ──(marked returned)──▶ returned
  │
  ├──(30 days pass)──▶ archived ──(poster renews)──▶ open
  └──(admin removes)──▶ removed
```

## The ownership check (FR-16)

A found item can have a `verificationQuestion`, e.g. "What is the lock screen wallpaper?".

- We store **only the question**, never the answer.
- The claimant writes their answer in `Claim.verificationAnswer`.
- The finder reads it and decides whether to accept.

Because the answer is never stored, nobody can find it by digging through the data.

## Services

Pages get data through `src/services`, never from the JSON directly:

| File | Main functions |
|---|---|
| `items.ts` | `getItems(filters)`, `getItemById`, `getItemsByPoster`, `createItem`, `updateItem`, `deleteItem`, `renewItem`, `getAllItemsForAdmin` |
| `claims.ts` | `getClaimsReceived`, `getClaimsSent`, `createClaim`, `acceptClaim` (also opens the chat), `rejectClaim` |
| `chats.ts` | `getChatsForUser`, `getChatById`, `getMessages`, `sendMessage`, `markChatRead`, `getUnreadCount`, `markReturned` |
| `notifications.ts` | `getNotifications`, `markNotificationRead`, `markAllNotificationsRead` |
| `admin.ts` | `createReport`, `getReports`, `resolveReport`, `setUserStatus`, `getStats` |
| `lookups.ts` | `getCategories`, `getLocations`, `getUsers`, `getUserById`, plus `categoryName` / `locationName` / `userName` helpers |
| `auth.ts` | `login`, `register`, `requestPasswordReset` (mock only) |

Every function returns a Promise with a short fake delay, so build your loading states. Data you create stays until you refresh the page.
