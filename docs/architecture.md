# Architecture reference

Moved verbatim from `CLAUDE.md`. Decisions and gotchas stay there; this is the lookup material.

### Route Structure

```
src/app/
├── page.tsx                          # Home
├── layout.tsx                        # Root layout — MainNav, Footer, Sentry, ThemeProvider
├── about/, blog/, career/, case-studies/, contact/
├── industries/
│   ├── page.tsx
│   ├── construction/, hvac-trades/
│   ├── logistics/, manufacturing/
├── innovation-hub/, methodology/, resources/, responsible-ai/
├── services/
│   ├── page.tsx
│   ├── consulting/, generative-ai/, training/
├── tools/
│   ├── roi-calculator/, ai-readiness/, use-cases/
└── api/
    ├── contact/route.ts              # Resend email + Upstash rate limiting
    ├── newsletter/route.ts           # Newsletter subscription
    └── observability/               # Sentry test endpoint
```

### Component Organization

Feature-organized, not type-organized:
```
src/components/
├── about/, blog/, contact/, home/, services/, tools/  # Feature-specific
├── common/     # Cross-feature shared components
├── layout/     # MainNav, Footer, PageWrapper, ThemeProvider
└── ui/         # shadcn/ui primitives
```

### Key Files

- `src/config/site.ts` — site name, URL, social links
- `src/app/layout.tsx` — root metadata (OG, Twitter, robots), Sentry initialization
- `next.config.mjs` — image optimization (AVIF/WebP), security headers, SWC minification, `console.log` stripped in production
- `tailwind.config.ts` — theme token definitions

### Testing Layout

```
tests/
├── unit/           # Vitest + jsdom; covers src/lib utilities
├── integration/    # Vitest + node; covers src/lib/blogPosts.ts filesystem logic
└── e2e/            # Playwright; smoke tests against built production server
```

Unit/integration coverage threshold is 95% for the files listed in each vitest config. Add new `src/lib/` utilities to the appropriate coverage `include` list.

### Observability

Sentry is integrated via `@sentry/nextjs`. The `src/app/api/observability/` route provides a test endpoint. Sentry config lives in `sentry.client.config.ts` / `sentry.server.config.ts` at the root.
