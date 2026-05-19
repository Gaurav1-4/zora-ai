# ZORAI AI

Premium AI systems agency platform — built with Next.js 15+ App Router, Supabase, and Vercel.

## Stack

- **Frontend:** Next.js, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion
- **Backend:** Supabase (PostgreSQL + Auth + RLS)
- **State:** TanStack Query, React Hook Form, Zod
- **Deploy:** Vercel

## Getting Started

### 1. Install dependencies

```bash
pnpm install
```

### 2. Configure environment

Copy `.env.example` to `.env.local` and fill in your Supabase credentials:

```bash
cp .env.example .env.local
```

### 3. Set up Supabase

```bash
# Start local Supabase (requires Docker)
pnpm exec supabase start

# Apply migrations
pnpm exec supabase db push

# Seed dev data
pnpm exec supabase db seed
```

Or link to a remote project:

```bash
pnpm exec supabase link --project-ref YOUR_PROJECT_REF
pnpm exec supabase db push
```

### 4. Run development server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Engineering governance

- [Engineering rules](docs/engineering-rules.md)
- [Architecture](docs/architecture.md)
- [UI governance](docs/ui-governance.md)
- [Audit report](docs/AUDIT-REPORT.md)

Apply migration `20250519000003_security_hardening.sql` after initial schema setup.

## Project Structure

```
src/
├── app/              # App Router routes
│   ├── (marketing)/  # Public pages
│   ├── (auth)/       # Login, signup, forgot password
│   └── (dashboard)/  # Protected: dashboard, portal, admin
├── components/       # UI, layout, marketing, shared
├── features/         # Vertical feature modules
├── server/           # Actions, services, repositories
└── lib/              # Supabase, auth, validations, SEO
supabase/
├── migrations/       # SQL schema + RLS
└── seed.sql          # Dev seed data
```

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start dev server |
| `pnpm build` | Production build |
| `pnpm lint` | Run ESLint |
| `pnpm typecheck` | TypeScript check |
| `pnpm db:types` | Regenerate Supabase types |

## Roles

- `admin` — Full admin panel access
- `founder` — Dashboard + blog CMS
- `client` — Client portal access
- `public` — Default role for new users

Promote users to admin via Supabase SQL:

```sql
UPDATE profiles SET role = 'admin' WHERE email = 'you@example.com';
```

## Deployment

Deploy to Vercel and set environment variables for each environment (preview, staging, production). Use separate Supabase projects per environment.
