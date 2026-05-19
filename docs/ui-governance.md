# ZORAI AI — UI Governance

Design system rules for consistent, premium AI-startup aesthetics (Linear / Vercel inspired).

## Design tokens

Source: [`src/styles/tokens.css`](../src/styles/tokens.css) + shadcn variables in [`src/app/globals.css`](../src/app/globals.css).

| Token category | Usage |
|----------------|-------|
| `--space-*` | Padding, gaps, section rhythm |
| `--text-*` | Type scale |
| `--radius-*` | Corners (prefer `--radius-lg` for cards) |
| `--shadow-*` | Elevation |
| `--duration-*`, `--ease-*` | Motion |
| `--accent-ai`, `--accent-glow` | Future brand highlights |

**Rule:** Do not hardcode `px` spacing in features — use Tailwind spacing or token-backed utilities.

## Typography hierarchy

| Level | Class / element | Use |
|-------|-----------------|-----|
| Display | `text-4xl`–`text-6xl font-bold tracking-tight` | Hero headlines |
| H1 | `PageHeader` title | Page titles |
| H2 | `text-2xl font-bold` | Section titles |
| H3 | `text-lg font-semibold` | Card titles |
| Body | `text-muted-foreground` | Descriptions |
| Label | shadcn `Label` | Form fields |
| Meta | `text-sm text-muted-foreground` | Captions, nav |

## Spacing rhythm

- Section vertical padding: `py-16 sm:py-24` via `Section` component
- Container: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- Card grids: `gap-6`, `sm:grid-cols-2 lg:grid-cols-3`
- Form fields: `space-y-4` or `space-y-6`

## Color usage

- **Background:** `bg-background` (dark-first via `defaultTheme="dark"`)
- **Surfaces:** `bg-card`, `bg-muted/20` for elevated sections
- **Borders:** `border-border/40` for subtle dividers
- **Primary actions:** `Button` default variant
- **Secondary:** `outline` or `ghost`
- **Destructive:** only for delete/danger

Do not introduce new palette colors without adding tokens.

## Motion philosophy

| Do | Don't |
|----|-------|
| Fade-in hero and section headers | Animate every list item |
| `viewport={{ once: true }}` | Infinite or looping animations |
| `--duration-normal` (250ms) | Bouncy easing on data UI |
| Motion primitives in `components/motion/` | Import framer-motion in every card |

## Layout consistency

- Marketing pages use `MarketingLayout` (header + footer)
- Dashboard uses `DashboardShell` (sidebar)
- Auth uses centered card (`AuthLayout`)
- Max content width for prose: `max-w-2xl` or `max-w-3xl`

## Component behavior

- **Buttons:** Use `ButtonLink` for navigation CTAs
- **Cards:** shadcn `Card` + `ContentCard` for listings
- **Empty states:** Always use `EmptyState` with title + optional CTA
- **Loading:** `Skeleton` matching final layout dimensions
- **Toasts:** `sonner` for form feedback only

## Responsive rules

- Mobile-first breakpoints
- Navigation collapses to `MobileNav` sheet below `md`
- Tables may scroll horizontally on small screens
- Typography scales: `text-3xl sm:text-4xl` pattern

## Accessibility

- All interactive elements need accessible names
- Form fields paired with `Label` + `htmlFor`
- Color contrast via shadcn OKLCH palette
- Focus rings: default shadcn `ring` styles
- No motion-only information

## Anti-patterns (reject in review)

- Random gradient backgrounds per page
- Inconsistent border radius (mixing `rounded-md` and `rounded-2xl` without reason)
- Inline styles for spacing/colors
- Stock illustration overload
- Multiple font families
- Client components for static text blocks

## Future cinematic UI

When enhancing visuals:

1. Extend tokens in `tokens.css`, not components
2. Add glow via `--shadow-glow` sparingly on hero
3. Use grid/dot backgrounds as CSS utilities
4. Keep content readable — motion supports, never distracts
