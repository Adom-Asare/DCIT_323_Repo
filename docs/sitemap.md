# Sitemap

Every page in Homing and how they connect. The visual version is done in Claude Design; this is the source of truth for URLs. If you add a page, update this file and `src/routes/router.tsx`.

## Public (anyone)

| URL | Page | Owner | Requirements |
|---|---|---|---|
| `/` | Home: Lost and Found tabs, recent items | Earl | FR-11 |
| `/browse` | Browse: search and filters | Earl | FR-12, FR-13 |
| `/items/:id` | Item detail | Daniel | FR-14, FR-15, FR-23 |
| `/how-it-works` | How it works | Earl | FR-29 |
| `/safety` | Safety tips | Earl | FR-30 |
| `/terms` | Terms of Use | Earl | FR-31 |
| `/privacy` | Privacy Notice | Earl | FR-31 |
| `/login` | Log in | Adom | FR-02 |
| `/register` | Create account | Adom | FR-01 |
| `/forgot-password` | Reset password | Adom | FR-03 |
| `*` | 404 page | Earl | FR-32 |

## Logged-in users

| URL | Page | Owner | Requirements |
|---|---|---|---|
| `/post` | Post a lost or found item | Daniel | FR-05, FR-08, FR-09, FR-16 |
| `/items/:id/edit` | Edit / delete / resolve / renew own post | Daniel | FR-06, FR-07, FR-10 |
| `/items/:id/claim` | Claim form with verification question | Nigel | FR-15, FR-16 |
| `/claims` | Claims received and sent; accept or reject | Nigel | FR-17 |
| `/chats` | Chat list with unread counts | Joseph | FR-18, FR-20 |
| `/chats/:chatId` | Chat thread; mark returned | Joseph | FR-18, FR-21, FR-23 |
| `/notifications` | Notifications | Nigel | FR-22 |
| `/profile` | My posts and my claims | Nigel | FR-04 |

## Admin

| URL | Page | Owner | Requirements |
|---|---|---|---|
| `/admin` | Dashboard stats | Joseph | FR-28 |
| `/admin/posts` | All posts; remove; mark returned | Joseph | FR-24, FR-26 |
| `/admin/reports` | Handle reports | Joseph | FR-25 |
| `/admin/users` | Suspend / reactivate users | Joseph | FR-25 |
| `/admin/settings` | Categories and locations | Joseph | FR-27 |

## Shared pieces

- **Report modal** (Daniel), opened from Item detail and Chat thread (FR-23)
- **Navbar and mobile bottom nav** (Adom); the centre "+" goes to `/post`

## Main flows

**Post an item**
Home → `+` / Post item → `/post` → submit → `/items/:id`

**Claim and handover**
1. `/items/:id` → "This is mine" → `/items/:id/claim` (answer the finder's question)
2. Finder gets a notification → `/claims` → Accept
3. Chat opens → `/chats/:chatId` → arrange a meeting on campus
4. Mark as Returned → item status `returned`, chat locks

**Report**
Item detail or chat → Report → admin sees it in `/admin/reports` → dismiss / remove / suspend

**Guests**
Trying to post, claim or chat sends you to `/login`, then back to where you were.
