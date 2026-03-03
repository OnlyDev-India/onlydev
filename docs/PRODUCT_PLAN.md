# OnlyDev — Product Plan

## 1. Vision & Goals

**Product name:** OnlyDev

**Vision:** A marketplace for **developers** to create **stores** and **publish products**. Stores can be of different types—e.g. **mechanical**, **software**, **UI/UX**—so developers can showcase and sell work from their discipline. Shoppers can **search for stores** (by type or name) and then **search products within a store**, or **search products across the app** and see **multiple stores** that offer the same product. Built as a modern full-stack application with a clear separation between API and frontend.

**Goals:**

- Ship an MVP that validates core user flows.
- Use a consistent, type-safe stack (TypeScript end-to-end).
- Keep the codebase maintainable and ready for more libraries/features later.

---

## 2. Tech Stack


| Layer             | Technology                   | Purpose                                            |
| ----------------- | ---------------------------- | -------------------------------------------------- |
| **Backend**       | Node.js + Express            | API server                                         |
| **API**           | routing-controllers          | Declarative REST controllers, dependency injection |
| **Frontend**      | Next.js (App Router)         | SSR, routing, React UI                             |
| **Database**      | PostgreSQL                   | Primary data store                                 |
| **ORM**           | Prisma                       | Schema, migrations, type-safe queries              |
| **Validation**    | Zod                          | Request/response and form validation               |
| **Auth**          | better-auth                  | Sign-up, sign-in, sessions, OAuth (e.g. GitHub)    |
| **Data fetching** | React Query (TanStack Query) | Server state, caching, mutations                   |
| **UI**            | shadcn/ui                    | Accessible, customizable components                |
| **Styling**       | Tailwind CSS                 | Utility-first CSS                                  |


*Additional libraries will be added as needed and documented here.*

---

## 3. Architecture Overview

```
main/
├── apps/
│   ├── backend/          # Express API (routing-controllers, Prisma, better-auth)
│   │   ├── src/
│   │   │   ├── controllers/
│   │   │   ├── middleware/
│   │   │   ├── services/
│   │   │   ├── validators/   # Zod schemas
│   │   │   └── index.ts
│   │   ├── prisma/
│   │   │   ├── schema.prisma   # Single file: all models (auth + app)
│   │   │   ├── app-models.prisma   # Reference: merge into schema after auth:generate
│   │   │   └── migrations/
│   │   └── package.json
│   │
│   └── frontend/         # Next.js app
│       ├── app/          # App Router (pages, layouts)
│       ├── components/
│       ├── lib/          # API client, auth client, React Query setup
│       ├── hooks/
│       └── package.json
│
├── docs/                 # Product plan, daily tasks, ADRs
│   ├── PRODUCT_PLAN.md   # This file
│   └── DAILY_TASKS.md    # Day-by-day task breakdown
│
└── package.json          # Optional: root scripts (e.g. turbo for monorepo)
```

**Data flow:**

- Frontend (Next.js) → React Query → fetch to Express API.
- Express → routing-controllers → services → Prisma → PostgreSQL.
- better-auth handles auth; session/token validated in Express middleware.
- Zod used for request body/query validation and shared types where useful.

---

## 4. User Personas

- **Developer (seller):** Creates one or more stores and publishes products. Stores can be categorized by type—e.g. **mechanical**, **software**, **UI/UX**—so they can represent different kinds of dev work (hardware, apps, design, etc.).
- **Shopper:** Browses and searches stores (optionally by type: mechanical, software, UI/UX); searches products within a store or app-wide and sees multiple stores offering the same product.
- **Visitor:** Browses public stores and products; may be prompted to sign up to take actions (e.g. save, contact).
- **Admin (later):** Moderation, store/product approval, analytics.

---

## 5. Core Features (MVP)

Prioritize based on your ChatGPT discussion; adjust names and scope as needed.


| #   | Feature                      | Description                                                                                 | Priority |
| --- | ---------------------------- | ------------------------------------------------------------------------------------------- | -------- |
| 1   | **Auth**                     | Sign up, sign in, sign out, session handling, optional OAuth (e.g. GitHub) via better-auth  | P0       |
| 2   | **User profile**             | View/edit profile (name, avatar, bio, links). Protected routes.                             | P0       |
| 3   | **Stores**   | Developer stores with a type (e.g. mechanical, software, UI/UX). CRUD; only owner can edit/delete. | P0       |
| 4   | **Products** | Users publish products to their stores. Product belongs to one store; only store owner can manage. | P0       |
| 5   | **Search stores** | Shoppers search/browse stores (optionally by type); from a store page, search products within that store. | P0       |
| 6   | **Search products (app-wide)** | Shoppers search products across the app; results show same product in multiple stores. | P0       |
| 7   | **Home / browse** | Landing; browse featured or recent stores and products (public). | P0       |
| 8   | **Notifications (optional)** | In-app or email notifications — can be Phase 2                                              | P1       |


**Store types:** Stores are for developers and can be categorized as **mechanical**, **software**, **UI/UX**, or similar—so shoppers can filter by discipline.

---

## 6. API Design (High Level)

- **Base URL:** `http://localhost:4xxx/api` (or env-driven).
- **Auth:** Session cookie or Bearer token (align with better-auth); middleware on protected routes.
- **Conventions:**
  - REST-style: `GET/POST/PUT/PATCH/DELETE` with JSON.
  - Request validation with Zod; return consistent error shape `{ error, code, details? }`.
  - Pagination: `limit` + `cursor` or `offset` for list endpoints.

**Example endpoints (adjust to your domain):**


| Method | Path             | Description                           |
| ------ | ---------------- | ------------------------------------- |
| POST   | /auth/sign-up    | Register (or delegate to better-auth) |
| POST   | /auth/sign-in    | Login                                 |
| POST   | /auth/sign-out   | Logout                                |
| GET    | /auth/session    | Current user/session                  |
| GET    | /users/me        | Current user profile                  |
| PATCH  | /users/me        | Update profile                        |
| GET    | /users/:id       | Public profile (if applicable)        |
| GET    | /stores          | List stores (filter by type: mechanical, software, UI/UX, etc.) |
| GET    | /stores/:id      | Get one store (with products)        |
| POST   | /stores          | Create store (auth)                  |
| PATCH  | /stores/:id      | Update store (auth, ownership)       |
| DELETE | /stores/:id      | Delete store (auth, ownership)       |
| GET    | /stores/:id/products | List products in store (with search) |
| GET    | /products        | Search products app-wide (returns product + stores offering it) |
| GET    | /products/:id    | Get one product (with store info)    |
| POST   | /stores/:id/products | Create product in store (auth, store owner) |
| PATCH  | /products/:id    | Update product (auth, store owner)   |
| DELETE | /products/:id    | Delete product (auth, store owner)   |


---

## 7. Database (Prisma + PostgreSQL)

- **Naming:** Tables plural or singular per your convention; use Prisma schema conventions.
- **MVP tables (conceptual):**
  - `User` — id, email, name, image, emailVerified, createdAt, updatedAt. (better-auth may add its own tables.)
  - `Profile` or extend User — bio, website, social links, etc.
  - `Store` — id, userId (owner), name, slug, description, **type** (e.g. enum: mechanical, software, ui_ux), createdAt, updatedAt.
  - `Product` — id, storeId, name, description, price/custom fields, timestamps, status.
  - Optional: `Session`, `Account` if not fully managed by better-auth.

Migrations: use `prisma migrate dev` for development; document any seed data in `docs` or `prisma/seed.ts`.

---

## 8. Frontend Structure (Next.js + shadcn + React Query)

- **App Router:** Use `apps/frontend/app/` for routes; layout for auth state and global UI.
- **Auth:** better-auth client; protect routes via middleware or layout checks; pass session to React Query where needed.
- **Data:** React Query for all server state; hooks per resource (e.g. `useMe`, `useCoreEntityList`, `useCoreEntity(id)`).
- **UI:** shadcn components + Tailwind; theme and tokens in `tailwind.config` and CSS variables.
- **Forms:** Controlled components with Zod validation; submit via React Query mutations.

---

## 9. Phases & Milestones


| Phase                     | Focus                                                        | Outcome                                                                 |
| ------------------------- | ------------------------------------------------------------ | ----------------------------------------------------------------------- |
| **Phase 1 – Foundation**  | Repos, DB, auth, basic UI shell                              | User can sign up, sign in, see a protected page and profile placeholder |
| **Phase 2 – Stores & products** | Stores and products CRUD; list/detail pages; store type filter | Full flow: create stores (with type), add products, list by store/type  |
| **Phase 3 – Polish**      | Home/feed, empty states, errors, loading                     | MVP ready for internal/dogfood testing                                  |
| **Phase 4 – Next**        | Notifications, search, or other items from your conversation | To be broken into tasks later                                           |


---

## 10. Success Criteria (MVP)

- User can register and log in (and optionally with GitHub).
- User can view and edit own profile.
- User can create, view, update, delete stores (with type: mechanical, software, UI/UX) and products.
- Public (or unauthenticated) view for listing/browsing where applicable.
- API validated with Zod; errors returned in a consistent format.
- Frontend uses React Query and shadcn; no critical a11y issues.

---

## 11. Docs to Add Later

- **ADRs:** Decisions (e.g. why routing-controllers, why better-auth).
- **API reference:** OpenAPI/Swagger or typed client docs.
- **Runbooks:** Local setup, env vars, deployment.
- **Changelog:** Features and tasks completed (can link to DAILY_TASKS.md).

---

*This product plan is based on the OnlyDev product discussion. Refine features and entities to match your exact conversation and priorities.*