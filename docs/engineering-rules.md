# ZORAI AI — Engineering Rules

Governance document for all contributors and AI agents. These rules prevent architecture drift.

## Core principles

1. **Server-first** — Default to React Server Components. Client components are the exception.
2. **Security-first** — RLS is authoritative; app layer validates auth, input, and ownership.
3. **Typed boundaries** — Zod at every external input edge; TypeScript strict mode.
4. **Thin routes** — `src/app/` pages compose features; no business logic in route files.
5. **No premature abstraction** — Three similar lines beat a wrong abstraction.

## Folder conventions

| Path | Purpose |
|------|---------|
| `src/app/` | Routes, layouts, metadata only |
| `src/features/<name>/` | Vertical slices: UI, hooks, types |
| `src/components/ui/` | shadcn primitives — no business logic |
| `src/components/layout/` | Shells: header, footer, dashboard |
| `src/components/marketing/` | Shared marketing blocks |
| `src/components/shared/` | Cross-cutting UI patterns |
| `src/server/actions/` | Server Actions (`"use server"`) |
| `src/server/services/` | Business orchestration |
| `src/server/repositories/` | Supabase data access only |
| `src/lib/validations/` | Zod schemas (single source) |
| `src/lib/domain/` | Pure types, enums, RBAC rules |
| `supabase/migrations/` | Ordered SQL + RLS |

## Naming

- Files: `kebab-case.tsx`, `*.repository.ts`, `*.service.ts`, `*.actions.ts`
- Components: `PascalCase`
- DB: `snake_case` tables/columns
- Query keys: `['feature', 'entity', ...filters]`

## Server / client rules

### Use Server Components when

- Fetching data for pages
- Rendering static or ISR content
- SEO metadata and JSON-LD

### Use Client Components only when

- `useState`, `useEffect`, event handlers
- TanStack Query (dashboard islands)
- Framer Motion (wrap in `components/motion/`)
- shadcn interactive primitives

### Never

- Import `@/lib/supabase/client` in feature UI (browser Supabase is disallowed)
- Call repositories from client components
- Put business logic in `components/ui/`

## Data flow (mandatory)

```
UI → Server Action → Zod → Service → Repository → Supabase
```

Exceptions:
- Public marketing pages may call repositories from RSC (read-only)
- Route handlers for webhooks/cron and dashboard client fetch APIs

## Validation rules

- All schemas live in `src/lib/validations/`
- Server Actions **must** `safeParse` before services
- Client forms should use the same schemas via `zodResolver` when using RHF
- Never accept raw `string` for enum fields (status, role, type)

## Service layer rules

| Domain | Service |
|--------|---------|
| Auth | `auth.service.ts` |
| Leads / CRM | `leads.service.ts` |
| Admin CMS / CRM | `admin.service.ts` |
| Portal | `portal.service.ts` |

Repositories must not be imported from Server Actions except through services.

## Auth / security rules

- Middleware refreshes session + RBAC — **not sufficient alone**
- Every protected Server Action calls `requireRoleAction()` or `requireAuth()`
- Portal APIs must verify `client_members` membership, not only role
- Use `getSafeRedirectPath()` for all post-auth redirects
- Never export repository functions from `"use server"` files
- Never expose `SUPABASE_SERVICE_ROLE_KEY` to client bundles
- Auth errors return generic messages (no account enumeration)

## Component rules

- Max ~150 lines per component file; split if larger
- No business logic in presentational components
- Use `ButtonLink` for link-styled buttons (base-ui Button has no `asChild`)
- Prefer `PageHeader`, `Section`, `EmptyState` over one-offs

## Performance rules

- `revalidate` on public CMS routes (default 3600)
- `QueryProvider` only under `(dashboard)/layout`
- Lazy-load heavy client modules
- Framer Motion: section-level only, not per-element on lists

## Dependencies

- Do not add packages without justification in PR description
- Remove unused deps when identified (`nuqs` until used)

## PR checklist

- [ ] Zod validation on new Server Actions
- [ ] `requireRoleAction` on protected mutations
- [ ] No new direct Supabase calls from client
- [ ] Types use `Tables<"entity">` not inline shapes
- [ ] `pnpm typecheck` and `pnpm build` pass
