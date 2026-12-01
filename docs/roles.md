# Roles

Each member owns specific pages and features. "Owns" means you build it, open the PR, and fix bugs in it. Anyone can help anyone.

| Member | Owns | Branch example |
|---|---|---|
| **Adom Kwaku Asare** (Group Leader) | Repo setup, routing, layout (Navbar, Footer, MobileNav), mock data and services, Login / Register / Forgot password, route guards, integration, PR reviews | `feat/register-page-adom` |
| **Earl Yaw Asamoah** | Home, Browse with search and filters, `ItemCard` component, How it works, Safety, Terms, Privacy, 404 | `feat/browse-page-earl` |
| **Daniel Ladzekpo** | Post item form (photos, validation, sensitive-item prompt, verification question), Edit item, Item detail, Report modal | `feat/post-form-daniel` |
| **Nigel Miranda Sedem Kedman** | Claim page, Claims inbox (received / sent, accept / reject), Profile, Notifications | `feat/claims-page-nigel` |
| **Joseph Kobina Acquah** | Chat list, Chat thread (send, mark returned, locked state), Admin: Dashboard, Posts, Reports, Users, Settings | `feat/chat-thread-joseph` |

## Shared work

- **ItemCard** (Earl) is used by Home, Browse, Profile and Admin posts. Build it early, because others depend on it.
- **UI components** (buttons, inputs, badges, modals) go in `src/components/ui`. Whoever needs one first builds it; check the folder before making a duplicate.
- **Styling** follows the Claude Design style guide once it's ready. Until then, keep it plain.

## Non-code work (everyone)

- Each member writes the report section for the pages they own.
- Everyone runs at least one usability test session (NFR-12).
- Everyone reviews at least one teammate's PR per week.
