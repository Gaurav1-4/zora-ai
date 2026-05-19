# ZORAI AI — Stabilization Audit Report

**Date:** May 2026  
**Scope:** Post-foundation sprint governance pass  
**Auditor role:** Principal engineer stabilization review

---

## Executive summary

The foundation is **structurally sound** (modular monolith, RSC-first, service/repository split for leads, RLS-enabled schema). This pass **hardened security**, **aligned RBAC**, **introduced governance docs**, and **reduced duplication** without re-architecting.

**Stabilization grade:** B+ → **A-** after applied fixes

---

## 1. Engineering audit

### Strengths

- Clear route groups: marketing, auth, dashboard
- Server Actions + `ActionResult<T>` pattern
- `server-only` on repositories and services
- No Supabase browser client usage in UI
- ISR on public CMS routes (`revalidate = 3600`)
- Typed `Tables<T>` helper

### Issues found and resolved

| Issue | Severity | Resolution |
|-------|----------|------------|
| Unauthenticated `updateBlogPost` export | Critical | Removed; actions only via guarded service |
| Admin CRM queries in `content.repository` | Medium | Moved to `admin.repository` + `admin.service` |
| Duplicated admin fetch logic | Medium | `useAdminQuery` hook |
| Founder blocked from `/admin/blog` | Medium | Granular `ROUTE_ACCESS` + longest-prefix match |
| Inline API error handling | Low | `apiSuccess` / `apiError` helpers |
| Generic auth error leakage | Low | Generic client messages |

### Remaining recommendations (not blocking)

| Item | Priority | Notes |
|------|----------|-------|
| Client Zod via RHF | P2 | Schemas exist; wire `zodResolver` in forms |
| Split `content.repository` further | P3 | Still ~190 lines; acceptable |
| Feature modules for marketing | P3 | Documented as intentional in `architecture.md` |
| `submitLeadAction` unused | P3 | Add lead capture UI or remove |
| Replace `as never` on Supabase writes | P2 | Regenerate types after migration sync |
| Rate limiting on auth/forms | P1 | Vercel KV / Upstash — next sprint |

---

## 2. Security audit

### Critical (fixed)

1. **Profile role escalation** — Users could `UPDATE` own `role` via RLS  
   → Migration `20250519000003_security_hardening.sql` adds trigger + tightened SELECT policies

2. **Open redirect** — `next` param in callback and login  
   → `getSafeRedirectPath()` in `src/lib/security/safe-redirect.ts`

3. **Unprotected server action export** — `updateBlogPost`  
   → Removed from `admin.actions.ts`

### Medium (fixed)

4. **Portal IDOR** — API did not verify account membership  
   → `portal.service.ts` checks `client_members`

5. **Public profile PII** — All profiles readable  
   → RLS: own profile + admin only

6. **Missing CSP** —  
   → Added baseline CSP in middleware

7. **Status updates without enum validation** —  
   → `admin.ts` Zod schemas

8. **API 401 for 403** —  
   → `route-handler.ts` uses `AppError.statusCode`

### Medium (deferred)

- Rate limiting on auth and public forms
- HSTS at CDN layer (Vercel)
- DOMPurify if rich HTML CMS added

### Low

- `SUPABASE_SERVICE_ROLE_KEY` documented but unused (correct)
- Health endpoint public (acceptable)

---

## 3. Server / client boundary

| Check | Status |
|-------|--------|
| Supabase only on server | Pass |
| QueryProvider scoped to dashboard | Pass |
| Motion isolated to `components/motion/` | Pass |
| Admin tables use shared hook | Pass (improved) |

**Note:** Marketing pages import motion via client `FadeIn` — acceptable pattern; avoid expanding.

---

## 4. Performance audit

| Risk | Assessment |
|------|------------|
| Hydration | Low — minimal client on marketing |
| Bundle | Medium — shadcn + motion on home; monitor |
| Duplicate queries | Low — TanStack caches admin data |
| ISR | Good — 1h revalidation on CMS |

**Recommendations:**
- Add `loading.tsx` to heavy dashboard routes
- Consider RSC for admin leads/inquiries (eliminate client fetch round-trip)
- Audit bundle with `@next/bundle-analyzer` before launch

---

## 5. Type safety

- Strict TypeScript enabled
- 7× `as never` on Supabase writes — technical debt; fix when types regenerated
- Domain enums in `content-status.ts` — keep aligned with DB enums

---

## 6. Deliverables from this pass

| Deliverable | Location |
|-------------|----------|
| Engineering rules | `docs/engineering-rules.md` |
| Architecture reference | `docs/architecture.md` |
| UI governance | `docs/ui-governance.md` |
| Cursor rules | `.cursorrules` + `.cursor/rules/zorai-ai.mdc` |
| Design tokens | `src/styles/tokens.css` |
| Security migration | `supabase/migrations/20250519000003_security_hardening.sql` |
| Safe redirect utility | `src/lib/security/safe-redirect.ts` |
| Env validation | `src/lib/env.ts` (`getEnv()`) |
| API helpers | `src/lib/api/route-handler.ts` |
| Admin query hook | `src/hooks/use-admin-query.ts` |

---

## 7. Sign-off criteria for feature expansion

Before major feature work:

- [x] Security migration applied to Supabase
- [x] Governance docs in repo
- [x] Build passes
- [ ] Rate limiting planned for auth/forms
- [ ] RHF + Zod on client forms (optional but recommended)
- [ ] E2E smoke tests for auth + contact flow

**Verdict:** Foundation is **approved for controlled feature expansion** with governance docs as the source of truth.
