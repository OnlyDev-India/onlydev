# OnlyDev Backend

Express API with routing-controllers, Prisma, PostgreSQL, and better-auth. Lives in **`apps/backend`**.

## Setup

1. **Install dependencies (yarn)**
   ```bash
   yarn install
   ```

2. **Database (Docker)**  
   From the repo root:
   ```bash
   docker compose up -d postgres
   ```
   Uses credentials from `docker-compose.yml`; `.env.example` is pre-filled to match.

3. **Environment**
   - Copy `.env.example` to `.env` (and set `DATABASE_URL` if not using Docker defaults)

4. **Schema (one Prisma file for all models)**
   - Better-auth models (User, Session, Account, Verification) are added via the better-auth CLI.
   - App models (Store, Product) live in a separate reference file and are merged into the main schema.
   ```bash
   yarn prisma:generate          # generate client from current schema
   yarn auth:generate            # add better-auth models to prisma/schema.prisma (may overwrite)
   ```
   After `auth:generate`, append the contents of **`prisma/app-models.prisma`** into **`prisma/schema.prisma`** so one file contains all models. Then run:
   ```bash
   yarn prisma:generate
   yarn prisma:migrate --name init
   ```

5. **Run**
   ```bash
   yarn dev                       # development (tsx watch)
   yarn build && yarn start       # production
   ```

## Scripts

| Script | Description |
|--------|-------------|
| `yarn dev` | Start dev server with hot reload |
| `yarn build` | Compile TypeScript to `dist/` |
| `yarn start` | Run compiled app (after build) |
| `yarn prisma:generate` | Generate Prisma client |
| `yarn prisma:migrate` | Run migrations (dev) |
| `yarn prisma:studio` | Open Prisma Studio |
| `yarn auth:generate` | Add better-auth models to `prisma/schema.prisma` (`npx auth@latest generate --yes`) |

## Structure

- `src/controllers/` — route handlers (routing-controllers)
- `src/services/` — business logic
- `src/middleware/` — auth, logging, etc.
- `src/validators/` — Zod schemas
- `src/config/` — env and config
- `src/lib/` — Prisma client, auth config
- `src/utils/` — errors, helpers
- `prisma/schema.prisma` — **single schema file** (generator, datasource, auth models + app models)
- `prisma/app-models.prisma` — **reference only**: Store, Product; merge into `schema.prisma` after `auth:generate`

## API

- `GET /api/health` — health check (public)
- `GET /api/users/me` — current user (requires auth; session from better-auth)
- `POST/GET /api/auth/*` — better-auth (sign-up, sign-in, sign-out, session, etc.)
