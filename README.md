# Homing — Campus Lost & Found

DCIT 323 (Multimedia and Web Design) final project · **Group 19 (Motive)** · University of Ghana
Due **20 January 2027**

Homing helps students and staff post lost and found items, claim items safely with an ownership check, and arrange the handover in in-app chat.

## Team

| Name | Student ID | Owns |
|---|---|---|
| Adom Kwaku Asare (Group Leader) | 22304024 | App shell, routing, mock data layer, auth pages, integration, PR reviews |
| Earl Yaw Asamoah | 22395485 | Home, Browse, ItemCard, info pages, 404 |
| Daniel Ladzekpo | 22410455 | Post/Edit item, Item detail, Report modal |
| Nigel Miranda Sedem Kedman | 22306562 | Claim page, Claims inbox, Profile, Notifications |
| Joseph Kobina Acquah | 22409409 | Chats, Admin pages |

Full breakdown: [docs/roles.md](docs/roles.md)

## Tech stack

Only what we actually use:

- **React + TypeScript**: UI
- **Vite**: dev server and build
- **Tailwind CSS**: styling
- **React Router**: pages and navigation
- **Mock data (local JSON)**: stands in for the backend for now

## Getting started

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
git clone https://github.com/Adom-Asare/DCIT_323_Repo.git
cd DCIT_323_Repo
npm install
npm run dev
```

Open the link it prints (usually http://localhost:5173).

### Demo accounts

Any password works (mock login). The login page lists these in dev mode.

| Role | Email |
|---|---|
| Student | ama.owusu@example.com |
| Student | kwame.mensah@example.com |
| Admin | admin@homing.example.com |

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the app locally |
| `npm run build` | Type-check and build. **Run this before opening a PR.** |
| `npm run lint` | Check code style |
| `npm run preview` | Preview the production build |

## Project structure

```
src/
  components/
    layout/     Navbar, Footer, MobileNav, RootLayout, AdminLayout
    ui/         Shared building blocks (buttons, inputs, badges, modals)
    items/      Item-related components (ItemCard, etc.)
  context/      AuthContext (who is logged in)
  data/         Mock JSON (users, items, claims, chats...)
  hooks/        Shared hooks, e.g. useAuth
  lib/          Small helpers (formatting dates, etc.)
  pages/        One folder per area: home, browse, items, post, claims,
                chats, notifications, profile, admin, auth, info
  routes/       router.tsx (every URL) and guards.tsx (login/admin checks)
  services/     The ONLY code that touches the mock data
  types/        Shared TypeScript types. Use these, don't redefine them.
docs/           Requirements, sitemap, roles, data model
```

### Three rules for the code

1. **Pages never import from `src/data` directly.** Call the functions in `src/services` (e.g. `getItems()`, `createClaim()`). When the backend arrives we only swap the services.
2. **Use the shared types in `src/types`.** If a type needs changing, change it in its own PR so everyone sees it.
3. **Each page starts as a placeholder** showing its owner and requirements. Replace it with your real page.

## Git workflow

Use branches and pull requests. **Don't push straight to `main`.**

1. Get the latest code: `git checkout main` then `git pull`
2. Create a branch named `feat/<feature>-<your-name>`, e.g. `feat/login-page-ama`:
   `git checkout -b feat/browse-page-earl`
3. Commit your work on it and push: `git push -u origin feat/browse-page-earl`
4. Open a pull request into `main` that says what you did (the template will guide you).
5. A teammate reviews it and merges it. **Don't merge your own pull requests.**

### Never commit secrets

`.env` files, API keys and database passwords stay out of the repo. `.env` is already in `.gitignore`. If you ever need environment variables, add the variable names (no values) to `.env.example`.

## Docs

- [Requirements specification](docs/Requirements_Specification.docx)
- [Sitemap](docs/sitemap.md)
- [Roles](docs/roles.md)
- [Data model](docs/data-model.md)
