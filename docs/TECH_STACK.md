# OnlyDev — Tech Stack & Libraries

Current and planned libraries. Add new entries here as you adopt them.

---

## Current stack

| Category | Library | Version (optional) | Notes |
|----------|---------|--------------------|--------|
| **Backend runtime** | Node.js + Express | - | API server |
| **Backend routing** | routing-controllers | - | Declarative controllers, DI |
| **Frontend framework** | Next.js (App Router) | - | SSR, routing |
| **Database** | PostgreSQL | - | Primary store |
| **ORM** | Prisma | - | Schema, migrations, client |
| **Validation** | Zod | - | API + forms |
| **Auth** | better-auth | - | Sign up/in, sessions, OAuth |
| **Server state (frontend)** | React Query (TanStack Query) | - | Caching, mutations |
| **UI components** | shadcn/ui | - | Accessible components |
| **Styling** | Tailwind CSS | - | Utility CSS |

---

## To add later

- *(Add libraries here as you decide, e.g. file upload, email, search, etc.)*

---

## Backend (`apps/backend`) – key deps

- `express`
- `routing-controllers`
- `reflect-metadata`
- `prisma` + `@prisma/client`
- `better-auth`
- `zod`

## Frontend (`apps/frontend`) – key deps

- `next`
- `react` + `react-dom`
- `@tanstack/react-query`
- `zod`
- `better-auth` (client)
- `tailwindcss`
- shadcn dependencies (see shadcn docs)

---

*Update this file whenever you add or remove a major library.*
