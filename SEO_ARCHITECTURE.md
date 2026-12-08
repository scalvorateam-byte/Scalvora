# SCALVORA content platform architecture

## Current system and decision

The audited checkout is a static website: `index.html`, `about.html`, eight `services/*.html` pages, shared CSS and browser JavaScript. There is no React, TypeScript, Vite, Tailwind, React Router, `package.json`, or Sanity configuration. The existing pages remain the source of truth. The new content layer is pre-rendered to HTML with a small Node.js build script and no runtime framework or dependency. This keeps every article and hub readable by search engines without JavaScript and allows the current visual system to be reused.

## Content flow

```text
content/site-content.mjs (reviewed editorial records)
  → scripts/generate.mjs (schema checks, escaping, shared templates)
  → clean URL folders with index.html (hubs, services, articles, tools)
  → scripts/build.mjs (copy all public pages/assets to dist/ and validate links)
  → static host
```

Existing `*.html` routes stay live. New public routes use `/slug/` folders; links are relative to the site root. `/about/` and `/portfolio/` are canonical content views, while `/about.html` and the homepage `#portfolio` remain available to preserve old links. Canonical host rules and redirects are deferred until the production domain and hosting platform are confirmed. Generated HTML does not assert an invented absolute domain.

## Reusable presentation

New pages share one generator for SEO head metadata, header, navigation, breadcrumbs, article cards, content body, related links, CTA, and footer. `content-platform.css` adds responsive article and hub styling using the existing Manrope/DM Sans fonts, ink, cream, and red colors. The old site CSS and its behavior remain intact. The content layer is build-time HTML so no client routing is needed for indexing.

## CMS decision

Sanity is not installed. The first release uses versioned content modules and a validated schema. Editors can create, edit, draft, and publish through the repository and its review workflow. Images live in the repository or a controlled CDN; `featuredImage.alt` is required. This is a private editorial workflow, not a public admin panel.

If nontechnical editing becomes necessary, Sanity is the recommended next CMS: its hosted Studio provides access-controlled editing, media upload, drafts, and references. Build a Sanity adapter that maps to the same content schema; keep static generation and require a deploy webhook after publishing. Do not expose Sanity write tokens to browser code. CMS installation, credentials, and content migration are separate from this architecture release.

## SEO and delivery safeguards

- One crawlable URL per published record. Draft records are never generated or linked.
- Unique title, description, H1, and breadcrumb per page. Only use factual author, date, image, and service claims.
- Cross-link article to its hub, relevant service, related content, and consultation.
- A generated sitemap/absolute canonical layer is held until the real production hostname is confirmed. The route manifest is ready for that step.
- The static build validates internal file and fragment targets. A production crawl and Core Web Vitals check remain deployment-stage tasks.
- Content and tool calculations are informational; marketplace fees, policies, taxes, and eligibility must be checked against the current platform rules before publication.

## Boundaries

This release adds content architecture and initial useful pages. It does not replace the established homepage, service detail layouts, portfolio behavior, or help centre. Public writing tools, publishing controls, and user accounts are intentionally absent.
