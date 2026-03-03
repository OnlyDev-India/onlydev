---
name: OnlyDev Product Build Plan
overview: "A phased execution plan to build OnlyDev from scratch: a marketplace for developers to create stores (by type: mechanical, software, UI/UX) and publish products; shoppers search stores and products (within a store or app-wide). Aligns with PRODUCT_PLAN and DAILY_TASKS."
todos:
  - id: todo-1772387194449-crs85uzrz
    content: ""
    status: pending
isProject: false
---

# OnlyDev — Product Build Execution Plan

## Current state

- **Codebase:** Docs only. No `app/backend` or `app/frontend` code exists yet ([docs/PRODUCT_PLAN.md](docs/PRODUCT_PLAN.md), [docs/DAILY_TASKS.md](docs/DAILY_TASKS.md)).
- **Domain:** Marketplace for **developers** to create **stores** and publish **products**. Stores have a **type** (mechanical, software, UI/UX) so developers can showcase work by discipline. Shoppers search stores (by type or name), search products within a store, or search products app-wide and see multiple stores offering the same product.
- **Docs:** [PRODUCT_PLAN.md](docs/PRODUCT_PLAN.md) defines Stores, Products, store types, and API (§5–7). [DAILY_TASKS.md](docs/DAILY_TASKS.md) is aligned (Day 9 Stores, Day 10 Products + Store list/detail, Day 11 create/edit UI, Day 12 Search & home). [TECH_STACK.md](docs/TECH_STACK.md) lists stack and key deps.

---

## Architecture (reference)

```mermaid
flowchart LR
  subgraph frontend [Frontend Next.js]
    UI[App Router + shadcn]
    RQ[React Query]
    AuthC[better-auth client]
  end
  subgraph backend [Backend Express]
    RC[routing-controllers]
    SVC[services]
    Prisma[Prisma]
    AuthB[better-auth]
  end
  DB[(PostgreSQL)]
  UI --> RQ --> API
  UI --> AuthC --> API
  API[fetch /api] --> RC --> SVC --> Prisma --> DB
  API --> AuthB
  AuthB --> Prisma
```



- **Data flow:** Frontend → React Query / fetch → Express API → routing-controllers → services → Prisma → PostgreSQL. Auth via better-auth (session/cookie or Bearer).
- **Folder layout:** As in [docs/PRODUCT_PLAN.md](docs/PRODUCT_PLAN.md): `app/backend/` (Express, Prisma, controllers, services, validators), `app/frontend/` (Next.js App Router, components, lib, hooks).

**Phase ↔ day mapping:**


| Plan phase | DAILY_TASKS days | PRODUCT_PLAN §9           |
| ---------- | ---------------- | ------------------------- |
| 1–4        | 1–8              | Phase 1 Foundation        |
| 5          | 9                | Phase 2 Stores & products |
| 6          | 10–11            | Phase 2 (continued)       |
| 7          | 12               | Phase 3 Polish            |
| 8          | 13+              | Phase 4 Next              |


---

## Phase 1 — Foundation (Days 1–2)

**Goal:** Backend runs, DB schema exists, first migration applies.


| Step | Action                                                                                                                                                                  | Reference                                           |
| ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| 1.1  | Create `app/backend` package (TypeScript, ts-node/tsx), add Express + routing-controllers + reflect-metadata.                                                           | [DAILY_TASKS.md Day 1](docs/DAILY_TASKS.md) 1.1–1.4 |
| 1.2  | Add `HealthController` with `GET /health` → `{ status: "ok" }`; wire with `createExpressServer`.                                                                        | Same                                                |
| 1.3  | `prisma init` in backend; PostgreSQL, `DATABASE_URL` in `.env.example`; `.env` in `.gitignore`.                                                                         | Day 1.5–1.7                                         |
| 1.4  | Define Prisma schema: **User** (id, email, name, image, emailVerified, createdAt, updatedAt) + better-auth **Session** / **Account** as per better-auth Prisma adapter. | [PRODUCT_PLAN.md §7](docs/PRODUCT_PLAN.md)          |
| 1.5  | Run `prisma migrate dev --name init`; optional `prisma/seed.ts` and `prisma.seed` in package.json.                                                                      | Day 2.3–2.4                                         |


**Done when:** Backend serves `GET /health` and Prisma migration applies cleanly.

---

## Phase 2 — Auth (Days 3–4)

**Goal:** Sign-up/sign-in at API level; protected route returns current user.


| Step | Action                                                                                                                                                   | Reference                                   |
| ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| 2.1  | Install and configure better-auth in Express (secret, basePath, Prisma adapter); mount auth routes (e.g. `/api/auth/...`).                               | [DAILY_TASKS.md Day 3](docs/DAILY_TASKS.md) |
| 2.2  | Session middleware so session is available on request; test sign-up/sign-in (e.g. curl/Postman) and DB.                                                  | Day 3.3–3.4                                 |
| 2.3  | Auth middleware for routing-controllers: read session, attach user, return 401 if missing; use `@Authorized()` or custom decorator.                      | Day 4.1–4.3                                 |
| 2.4  | Add `UsersController`: `GET /users/me` (current user from request). Introduce Zod for validation and consistent error shape `{ error, code, details? }`. | Day 4.2, 4.4                                |


**Done when:** Authenticated `GET /users/me` returns user; unauthenticated returns 401.

---

## Phase 3 — Frontend shell and auth UI (Days 5–7)

**Goal:** Next.js app talks to API; sign-up/sign-in/sign-out; protected profile shell.


| Step | Action                                                                                                                                                                                            | Reference                                       |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| 3.1  | Create Next.js app in `app/frontend` (App Router, TypeScript, Tailwind); add shadcn/ui; set `NEXT_PUBLIC_API_URL` and API client; call `GET /health`; add React Query provider.                   | [DAILY_TASKS.md Day 5–5.5](docs/DAILY_TASKS.md) |
| 3.2  | better-auth client; sign-up and sign-in forms; session in layout; sign-out.                                                                                                                       | Day 6.1–6.6                                     |
| 3.3  | Protect routes (e.g. `/dashboard`, `/profile`) for unauthenticated users; `useMe()` calling `GET /users/me`; profile page shell (name, email, avatar placeholder); nav links (Profile / Sign in). | Day 7.1–7.4                                     |


**Done when:** User can sign up, sign in, see session, sign out, and open a protected profile page.

---

## Phase 4 — Profile edit (Day 8)

**Goal:** Update profile from the UI.


| Step | Action                                                                                                                                                          | Reference                                           |
| ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| 4.1  | Backend: Zod schema for profile update (name, bio, website, etc.); `PATCH /users/me` in UsersController; validate body, update via Prisma, return updated user. | [DAILY_TASKS.md Day 8](docs/DAILY_TASKS.md) 8.1–8.2 |
| 4.2  | Frontend: Edit profile form with Zod; `useUpdateProfile()` mutation (invalidates `useMe()`); success/error feedback (toast or inline).                          | Day 8.3–8.5                                         |


**Done when:** User can edit profile and see changes after save.

---

## Phase 5 — Stores (backend CRUD) — Day 9

**Goal:** Full CRUD API for **stores** with **type** (mechanical, software, UI/UX). Frontend for stores is built in Phase 6 (Day 10–11) alongside products.


| Step | Action                                                                                                                                                                                                                                                                                                                      | Reference                                                                                       |
| ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| 5.1  | Prisma: Add **Store** model: id, userId (owner), name, slug, description, **type** (enum: `MECHANICAL`, `SOFTWARE`, `UI_UX`), createdAt, updatedAt. Run `prisma migrate dev --name add_stores`.                                                                                                                             | [DAILY_TASKS.md Day 9](docs/DAILY_TASKS.md) 9.1–9.2, [PRODUCT_PLAN.md §7](docs/PRODUCT_PLAN.md) |
| 5.2  | Backend: Zod create/update DTOs for store (include type). **StoresController** — list `GET /stores` (filter by type, pagination), get by id/slug `GET /stores/:id`, create `POST /stores`, update `PATCH /stores/:id`, delete `DELETE /stores/:id`. Only owner can update/delete; list is public with optional type filter. | [DAILY_TASKS.md](docs/DAILY_TASKS.md) 9.3–9.5, [PRODUCT_PLAN.md §6](docs/PRODUCT_PLAN.md)       |
| 5.3  | Test store CRUD with curl/Postman; confirm stores can be filtered by type (mechanical, software, UI/UX).                                                                                                                                                                                                                    | [DAILY_TASKS.md](docs/DAILY_TASKS.md) 9.6                                                       |


**Done when:** Store CRUD API is implemented and tested; stores filterable by type.

---

## Phase 6 — Products (backend) + Store & product UI — Days 10–11

**Goal:** Product CRUD API; store list/detail and product list/detail frontend; create/edit/delete UI for stores and products. Matches [DAILY_TASKS.md Day 10–11](docs/DAILY_TASKS.md).


| Step | Action                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Reference                                       |
| ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| 6.1  | **Day 10 backend:** Prisma **Product** model: storeId, name, description, price (or custom fields), timestamps. Migration. **ProductsController:** list products in store `GET /stores/:id/products` (with search `q`); get one product; create `POST /stores/:id/products`, update, delete (store owner only). App-wide `GET /products` (product + stores offering it) and `GET /products/:id` (with store info) per [PRODUCT_PLAN.md §6](docs/PRODUCT_PLAN.md). | [DAILY_TASKS.md](docs/DAILY_TASKS.md) 10.1–10.2 |
| 6.2  | **Day 10 frontend:** React Query `useStoreList(type?)`, `useStore(id)`. Store list page with type filter (mechanical, software, UI/UX). Store detail page: dynamic route `/stores/[id]` or `/stores/[slug]`; show store info + product list; link to product detail.                                                                                                                                                                                              | [DAILY_TASKS.md](docs/DAILY_TASKS.md) 10.3–10.4 |
| 6.3  | **Day 11 frontend:** Create store form (name, slug, description, type); edit store form (prefill, type selector); create/edit product form (scoped to store, store owner only). Delete store and product with confirmation; only store owner sees edit/delete.                                                                                                                                                                                                    | [DAILY_TASKS.md](docs/DAILY_TASKS.md) 11.1–11.4 |


**Done when:** Products exist per store; user can browse stores (filter by type), open a store to see products, and create/edit/delete stores and products from the UI.

---

## Phase 7 — Search & home — Day 12

**Goal:** App-wide product search (product + stores offering it), search within store, home/browse, and polish. Matches [DAILY_TASKS.md Day 12](docs/DAILY_TASKS.md) and [PRODUCT_PLAN.md §5](docs/PRODUCT_PLAN.md) #5–7.


| Step | Action                                                                                                                                                                                                                                                     | Reference                                                                              |
| ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 7.1  | Backend: `GET /products?q=...` returns products matching query; each result includes which **stores** offer it (same product, multiple stores). Ensure `GET /stores/:id/products?q=` for search within store. Pagination (limit/cursor) on list endpoints. | [DAILY_TASKS.md](docs/DAILY_TASKS.md) 12.1, [PRODUCT_PLAN.md §6](docs/PRODUCT_PLAN.md) |
| 7.2  | Frontend: Search products UI (header or search page); show product + list of stores offering it; link to store/product. On store detail page, filter/search products in that store only.                                                                   | [DAILY_TASKS.md](docs/DAILY_TASKS.md) 12.2–12.3                                        |
| 7.3  | Home/browse: Public landing with featured or recent stores (optionally by type: mechanical, software, UI/UX) and products. Reuse list APIs.                                                                                                                | [DAILY_TASKS.md](docs/DAILY_TASKS.md) 12.4                                             |
| 7.4  | Polish: Error handling (API errors from `{ error, code, details? }`), loading states, responsive layout. Global error boundary where appropriate.                                                                                                          | [DAILY_TASKS.md](docs/DAILY_TASKS.md) 12.5                                             |


**Done when:** Shoppers can search products app-wide (see multiple stores per product) and search within a store; home shows stores/products; MVP testable ([PRODUCT_PLAN.md §9 Phase 3](docs/PRODUCT_PLAN.md)).

---

## Phase 8 — Optional / Day 13+ ([PRODUCT_PLAN.md §9 Phase 4](docs/PRODUCT_PLAN.md), [DAILY_TASKS.md Day 13+](docs/DAILY_TASKS.md))

- OAuth (e.g. GitHub) via better-auth.
- Notifications (in-app or email) — P1 in PRODUCT_PLAN §5.
- More store types or categories; advanced search (filters by store type, price, etc.).
- Admin: moderation, store/product approval, analytics.
- ADRs, API reference (OpenAPI), runbooks (setup, env, deploy). See [PRODUCT_PLAN.md §11](docs/PRODUCT_PLAN.md).

---

## Doc alignment

- [docs/PRODUCT_PLAN.md](docs/PRODUCT_PLAN.md): Stores, Products, store types, API table (§5–7). No change needed.
- [docs/DAILY_TASKS.md](docs/DAILY_TASKS.md): Aligned with this plan — Day 9 Stores backend, Day 10 Products backend + Store list/detail, Day 11 Store & product create/edit UI, Day 12 Search & home.
- [docs/TECH_STACK.md](docs/TECH_STACK.md): Stack and key deps for backend and frontend.


---

## Success criteria (MVP recap) — [PRODUCT_PLAN.md §10](docs/PRODUCT_PLAN.md)

- User can register, sign in, sign out (optional GitHub later).
- User can view and edit own profile.
- User can create, view, update, delete **stores** (with type: mechanical, software, UI/UX) and **products** in their stores.
- Public listing/browsing: stores (filterable by type), products in a store, products app-wide (with store info).
- **Search:** stores by type or name; products within a store; products across the app (results show multiple stores offering same product).
- API: Zod validation, consistent error shape `{ error, code, details? }`; frontend: React Query, shadcn, no critical a11y issues, loading/error handling.

---

## Dependency order

```mermaid
flowchart TD
  P1[Phase 1 Days 1-2]
  P2[Phase 2 Days 3-4]
  P3[Phase 3 Days 5-7]
  P4[Phase 4 Day 8]
  P5[Phase 5 Day 9]
  P6[Phase 6 Days 10-11]
  P7[Phase 7 Day 12]
  P1 --> P2 --> P3 --> P4
  P4 --> P5 --> P6 --> P7
```

Execute phases in order. Follow [DAILY_TASKS.md](docs/DAILY_TASKS.md) task numbers within each day; backend before frontend where a day mixes both.