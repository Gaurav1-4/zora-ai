# ZORAI AI — Architecture

## Overview

ZORAI AI is a **modular monolith**: one Next.js deployable with strict internal boundaries.

```mermaid
flowchart TB
  subgraph client [Browser]
    RSC[Server Components]
    Islands[Client Islands]
  end

  subgraph next [Next.js]
    MW[Middleware]
    SA[Server Actions]
    API[Route Handlers]
  end

  subgraph app [Application Layer]
    SVC[Services]
    REPO[Repositories]
  end

  subgraph data [Supabase]
    Auth[Auth]
    PG[(PostgreSQL + RLS)]
  end

  RSC --> REPO
  Islands --> API
  Islands --> SA
  SA --> SVC --> REPO --> PG
  API --> SVC --> REPO
  MW --> Auth
```

## Layer responsibilities

| Layer | Location | Responsibility |
|-------|----------|----------------|
| Presentation | `src/app/`, `src/components/` | UI composition, no mutations |
| Features | `src/features/*/` | Domain UI slices |
| Actions | `src/server/actions/` | Mutations, form handling |
| Services | `src/server/services/` | Use cases, authorization checks |
| Repositories | `src/server/repositories/` | Supabase queries |
| Domain | `src/lib/domain/` | RBAC, enums, pure rules |
| Infrastructure | `src/lib/supabase/` | Clients, session |

## Route groups

| Group | Path | Auth |
|-------|------|------|
| Marketing | `(marketing)/` | Public |
| Auth | `(auth)/` | Guest only |
| Dashboard | `(dashboard)/` | Authenticated + RBAC |

### RBAC matrix

| Route prefix | Roles |
|--------------|-------|
| `/admin/blog` | admin, founder |
| `/admin/leads`, `/admin/inquiries` | admin |
| `/admin` | admin |
| `/dashboard` | admin, founder, client |
| `/portal` | admin, client |

Longest prefix wins (`hasRouteAccess` in `src/lib/domain/roles.ts`).

## Data model

See `supabase/migrations/` for full schema. Core entities:

- **Identity:** `profiles`, `user_roles`
- **CMS:** `services`, `projects`, `blog_posts`, `case_studies`, `resources`, `ai_tools`, `founder_content`
- **CRM:** `leads`, `inquiries`, `newsletter_subscribers`
- **Portal:** `client_accounts`, `client_members`, `portal_projects`, `portal_deliverables`

## Security model

Defense in depth:

1. Middleware — session refresh, RBAC, security headers, CSP
2. Server Actions — `requireRoleAction`, Zod
3. Services — ownership checks (portal membership)
4. PostgreSQL RLS — row-level authority

Critical RLS notes:
- Profiles: users see own row; admins see all; role changes blocked by trigger for non-admins
- CRM: public INSERT, admin SELECT/UPDATE
- Portal: membership-scoped SELECT

## State management

| Concern | Tool |
|---------|------|
| Server data | RSC + repositories |
| Dashboard client data | TanStack Query via `useAdminQuery` |
| Forms | Server Actions + Zod (RHF optional) |
| Theme | `next-themes` |

## Deployment

- **Host:** Vercel
- **DB/Auth:** Supabase per environment
- **Env:** `NEXT_PUBLIC_*` only in client; validate via `getEnv()`

## Evolution path

1. **Now:** Modular monolith
2. **Next:** RHF + shared form patterns, rate limiting
3. **Later:** Headless CMS adapter, background jobs, public API v1

Do not extract microservices until measurable pain exists.
