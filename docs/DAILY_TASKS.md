# OnlyDev — Daily Tasks

Breakdown of tasks by day. Mark items as done as you complete them. Adjust day boundaries to match your pace.

---

## Day 1 – Project & backend shell

**Goal:** Backend runs with Express + routing-controllers and connects to PostgreSQL.


| #   | Task                                  | Details                                                                                         |
| --- | ------------------------------------- | ----------------------------------------------------------------------------------------------- |
| 1.1 | Initialize backend package            | `yarn init` in `apps/backend`, add TypeScript, tsx, and scripts (build, dev).                   |
| 1.2 | Install Express + routing-controllers | Express, routing-controllers, reflect-metadata; minimal `express()` server.                     |
| 1.3 | Add first controller                  | Empty `HealthController` with `GET /health` returning `{ status: "ok" }`.                       |
| 1.4 | Wire controller to Express            | Use `createExpressServer` from routing-controllers with `controllers: [HealthController]`.      |
| 1.5 | Init Prisma                           | `prisma init` in `apps/backend`; set `provider = "postgresql"` and `url = env("DATABASE_URL")`. |
| 1.6 | Create `.env.example`                 | Document `DATABASE_URL` and `PORT`; add `.env` to `.gitignore`.                                 |
| 1.7 | Verify                                | Run backend; call `GET /health`; run `prisma generate`.                                         |


**Done when:** Backend responds on `/health` and Prisma generates client.

---

## Day 2 – Database schema & auth tables

**Goal:** Prisma schema with User (and any better-auth tables); first migration.


| #   | Task                                 | Details                                                                          |
| --- | ------------------------------------ | -------------------------------------------------------------------------------- |
| 2.1 | Define User model                    | In `schema.prisma`: id, email, name, image, emailVerified, createdAt, updatedAt. |
| 2.2 | Add better-auth tables (if required) | Add Session, Account (or follow better-auth Prisma adapter docs).                |
| 2.3 | Create migration                     | `prisma migrate dev --name init`.                                                |
| 2.4 | Add seed script (optional)           | `prisma/seed.ts` with one test user; add `prisma.seed` in package.json.          |
| 2.5 | Document schema                      | Short note in `docs` or in PRODUCT_PLAN.md on main tables.                       |


**Done when:** Migration applies cleanly; `prisma db push` or `migrate dev` succeeds.

---

## Day 3 – Auth (better-auth) on backend

**Goal:** better-auth configured in Express; sign-up and sign-in work at API level.


| #   | Task                   | Details                                                                 |
| --- | ---------------------- | ----------------------------------------------------------------------- |
| 3.1 | Install better-auth    | Add better-auth and any adapter (e.g. Prisma adapter).                  |
| 3.2 | Configure better-auth  | Create auth config (secret, basePath, database adapter, Prisma client). |
| 3.3 | Mount auth routes      | Use better-auth’s handler in Express (e.g. `/api/auth/...`).            |
| 3.3 | Session middleware     | Ensure session is available on request for protected routes.            |
| 3.4 | Test sign-up / sign-in | Call auth endpoints from curl/Postman; check DB for user/session.       |


**Done when:** New user can register and log in; session stored.

---

## Day 4 – Protected routes & user context

**Goal:** One protected endpoint that returns current user; Zod for validation if needed.


| #   | Task                                    | Details                                                                            |
| --- | --------------------------------------- | ---------------------------------------------------------------------------------- |
| 4.1 | Auth middleware for routing-controllers | Middleware that reads session and attaches user to request; return 401 if missing. |
| 4.2 | Create `UsersController`                | `GET /users/me` that returns current user (from request context).                  |
| 4.3 | Use `@Authorized()` or custom decorator | Mark `UsersController` or method as protected.                                     |
| 4.4 | Add Zod (optional)                      | Validate any request body/query for future endpoints; keep error shape consistent. |
| 4.5 | Test                                    | With valid session cookie/header, `GET /users/me` returns user; without, 401.      |


**Done when:** Authenticated call to `/users/me` returns user; unauthenticated returns 401.

---

## Day 5 – Next.js frontend shell

**Goal:** Next.js app runs; calls backend health and shows result.


| #   | Task                   | Details                                                                                                        |
| --- | ---------------------- | -------------------------------------------------------------------------------------------------------------- |
| 5.1 | Create Next.js app     | In `apps/frontend`: `npx create-next-app@latest` (App Router, TypeScript, Tailwind, no src dir if you prefer). |
| 5.2 | Add shadcn/ui          | Init shadcn; add a few components (e.g. Button, Card) to confirm setup.                                        |
| 5.3 | Configure API base URL | Env `NEXT_PUBLIC_API_URL`; create `lib/api.ts` or `lib/client.ts` with `fetch` base URL.                       |
| 5.4 | Call backend health    | On home page or a test page, fetch `GET /health` and display status.                                           |
| 5.5 | Add React Query        | Install @tanstack/react-query; add QueryClientProvider in layout.                                              |


**Done when:** Frontend loads; health check from API is displayed; React Query is ready.

---

## Day 6 – Auth on frontend (better-auth client)

**Goal:** Login and sign-up forms; session in UI; redirect when authenticated.


| #   | Task                        | Details                                                                                  |
| --- | --------------------------- | ---------------------------------------------------------------------------------------- |
| 6.1 | Install better-auth client  | Add better-auth client for Next.js/browser.                                              |
| 6.2 | Create auth client instance | Configure to point at backend API auth base path.                                        |
| 6.3 | Sign-up page                | Form (email, password, name); call auth client; show errors.                             |
| 6.4 | Sign-in page                | Form (email, password); call auth client; redirect on success.                           |
| 6.5 | Session in layout           | Get session (e.g. in layout or provider); show “Log out” if logged in, “Sign in” if not. |
| 6.6 | Sign-out                    | Button/link that calls sign-out and redirects to home.                                   |


**Done when:** User can sign up, sign in, see session state, and sign out.

---

## Day 7 – Protected frontend & profile placeholder

**Goal:** Protected route that fetches `/users/me`; profile page shell.


| #   | Task                              | Details                                                                               |
| --- | --------------------------------- | ------------------------------------------------------------------------------------- |
| 7.1 | Auth middleware or layout guard   | Redirect unauthenticated users from `/dashboard` or `/profile` to sign-in.            |
| 7.2 | React Query hook for current user | `useMe()` that calls `GET /users/me` (with credentials).                              |
| 7.3 | Profile page                      | Protected route that uses `useMe()` and displays name, email, placeholder for avatar. |
| 7.4 | Navigation                        | Link to “Profile” when logged in; link to “Sign in” when not.                         |


**Done when:** Logged-in user can open profile and see their data; logged-out user is redirected.

---

## Day 8 – Profile edit (API + form)

**Goal:** PATCH /users/me to update profile; profile edit form with validation.


| #   | Task                          | Details                                                                                 |
| --- | ----------------------------- | --------------------------------------------------------------------------------------- |
| 8.1 | Zod schema for profile update | Define fields (e.g. name, bio, website); use in backend.                                |
| 8.2 | PATCH /users/me in backend    | In UsersController; validate body with Zod; update user in Prisma; return updated user. |
| 8.3 | Edit profile form             | Form with name, bio, website (or your fields); client-side Zod validation.              |
| 8.4 | React Query mutation          | `useUpdateProfile()` that calls PATCH /users/me and invalidates `useMe()`.              |
| 8.5 | Success/error feedback        | Toast or inline message after save.                                                     |


**Done when:** User can update profile and see changes after reload.

---

## Day 9 – Stores (backend CRUD)

**Goal:** Full CRUD API for **stores**. Stores are for developers and have a **type** (e.g. mechanical, software, UI/UX).


| #   | Task                   | Details                                                                                                               |
| --- | ---------------------- | --------------------------------------------------------------------------------------------------------------------- |
| 9.1 | Prisma Store model     | Add Store: userId, name, slug, description, **type** (enum: mechanical, software, ui_ux), timestamps.                 |
| 9.2 | Migration              | `prisma migrate dev --name add_stores`.                                                                               |
| 9.3 | Zod schemas            | Create and update DTOs for store (include type).                                                                      |
| 9.4 | StoresController       | List (GET with optional filter by type + pagination), Get by id/slug, Create (POST), Update (PATCH), Delete (DELETE). |
| 9.5 | Authorization          | Only owner can update/delete; list is public with optional type filter.                                               |
| 9.6 | Test with curl/Postman | All store CRUD operations work with auth.                                                                             |


**Done when:** Store CRUD API is implemented and tested; stores can be filtered by type (mechanical, software, UI/UX).

---

## Day 10 – Stores + Products (backend) and Store list/detail (frontend)

**Goal:** Product CRUD API (products belong to a store). Frontend: list stores (with type filter) and store detail page.


| #    | Task                           | Details                                                                                                                     |
| ---- | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| 10.1 | Prisma Product model           | Product: storeId, name, description, price (or custom fields), timestamps.                                                  |
| 10.2 | Products controller (by store) | List products in a store (GET /stores/:id/products, with search); Get one product; Create/Update/Delete (store owner only). |
| 10.3 | React Query: stores            | `useStoreList(type?)`, `useStore(id)`. List page with type filter (mechanical, software, UI/UX).                            |
| 10.4 | Store detail page              | Dynamic route `/stores/[id]` or `/stores/[slug]`; show store info + product list; link to product detail.                   |


**Done when:** Products exist per store; user can browse stores (filter by type) and open a store to see its products.

---

## Day 11 – Store & product (create & edit UI)

**Goal:** Create and edit forms for stores (with type) and products.


| #    | Task                     | Details                                                                                                                                   |
| ---- | ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| 11.1 | Create store form        | Form: name, slug, description, **type** (mechanical / software / UI/UX); submit via `useCreateStore()`; redirect to store list or detail. |
| 11.2 | Edit store form          | Prefill from `useStore(id)`; type selector; `useUpdateStore(id)`; invalidate on success.                                                  |
| 11.3 | Create/edit product form | Form for product (name, description, price, etc.); scoped to store; only store owner.                                                     |
| 11.4 | Delete store/product     | Delete buttons with confirmation; redirect to list. Auth: only store owner sees edit/delete.                                              |


**Done when:** User can create and edit stores (with type) and products from the UI.

---

## Day 12 – Search & home

**Goal:** App-wide product search (same product in multiple stores); home/browse; polish.


| #    | Task                | Details                                                                                                                              |
| ---- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| 12.1 | Search products API | GET /products?q=... returns products matching query; each result includes which **stores** offer it (same product, multiple stores). |
| 12.2 | Search products UI  | Search page or header search; show product + list of stores offering it; link to store/product.                                      |
| 12.3 | Search within store | On store detail page, filter/search products in that store only.                                                                     |
| 12.4 | Home / browse       | Public landing: featured or recent stores (optionally by type: mechanical, software, UI/UX) and products.                            |
| 12.5 | Polish              | Error handling, loading states, responsive layout.                                                                                   |


**Done when:** Shoppers can search products app-wide (see multiple stores per product) and search within a store; home shows stores/products; MVP testable.

---

## Day 13+ – Optional / Phase 2

- OAuth (e.g. GitHub) with better-auth.
- Notifications (in-app or email).
- More store types or categories (extend mechanical, software, UI/UX).
- Advanced search (filters by store type, price, etc.).
- ADRs and runbooks in `docs`.

---

## How to use this doc

- Copy or move tasks to your issue tracker if you use one.
- Mark tasks with `[x]` or move “Done when” into a small checklist per day.
- If a day is too heavy, split; if light, pull in the next day’s first tasks.
- When you add new libraries (as mentioned in PRODUCT_PLAN.md), add a short “Setup” task on the day you introduce them.

