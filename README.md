# Pelestarian Kebudayaan Gorontalo

Cultural Heritage Management Platform — Next.js 15 (App Router) · TypeScript · Tailwind · Prisma · PostgreSQL · Auth.js v5 · Zod.

## Roles

| Role | Capabilities |
|------|--------------|
| **Public** | Browse & view published Cagar Budaya and OPK |
| **Admin** | CRUD Cagar Budaya & OPK, galleries, YouTube, Sketchfab, publish/draft |
| **Super User** | Manage admin accounts, view activity logs (+ everything Admin can do) |

## Getting started

```bash
# 1. Install
npm install

# 2. Configure environment
cp .env.example .env.local      # then edit DATABASE_URL, AUTH_SECRET, SUPERUSER_*

# 3. Create the database schema
npm run db:migrate -- --name init

# 4. Seed the super user + sample content
npm run db:seed

# 5. Run
npm run dev
```

Generate `AUTH_SECRET` with `npx auth secret`.

## Architecture map

```
src/
  app/                 # routes (App Router) — route groups: (public) (auth) (dashboard)
    api/auth/[...nextauth]/route.ts
  schemas/             # Zod — single source of truth, shared client + server
  server/
    actions/           # Server Actions (mutations): assertRole -> Zod -> mutate -> log -> revalidate
    queries/           # read helpers (public = PUBLISHED only; dashboard = all)
    services/          # activity-log, etc.
  lib/
    prisma.ts          # PrismaClient singleton
    auth.ts            # NextAuth instance (Credentials + bcrypt)
    auth.config.ts     # edge-safe config (shared with middleware)
    rbac.ts            # requireUser / requireRole / assertRole
    slug.ts            # unique slug generation
  middleware.ts        # coarse route gate
  types/next-auth.d.ts # session/JWT type augmentation
```

## Security model (defense in depth)

1. **Middleware** (`middleware.ts` + `auth.config.ts`) — coarse gate on `/dashboard/*`, super-user gate on `/dashboard/admin/*`.
2. **Server guards** (`lib/rbac.ts`) — authoritative checks in layouts/pages.
3. **Action-level** — every mutation re-runs `assertRole` + Zod before touching the DB.

No public signup. Accounts come from the seed (super user) or are created by a super user.
