# SCALVORA editorial content schema

## Content types

`hub`: category landing page with a title, description, introduction, featured links, and children. `service`: route-led overview or a deep service page. `article`: long-form learning guide or blog item. `tool`: self-contained client-side calculator with a static explanation. `resource`: downloadable asset with instructions. `industryGuide`: sector-specific marketplace guide. `portfolio`: overview of parent-company work with clear attribution.

## Shared record

| Field | Type | Requirement |
|---|---|---|
| `id` | string | Stable unique identifier, never reused |
| `type` | enum | `hub`, `service`, `article`, `tool`, `resource`, `industryGuide`, `portfolio` |
| `title` | string | Human page title and H1, unique within collection |
| `slug` | string | Lowercase words separated by hyphens; unique within its route collection |
| `path` | string | Absolute path beginning and ending `/`; unique sitewide |
| `seoTitle` | string | Specific title tag; keep readable and unique |
| `metaDescription` | string | Accurate page summary for search/social snippets |
| `mainKeyword` | string | One intent phrase; editorial field, not a meta keyword tag |
| `secondaryKeywords` | string[] | Supporting related phrases, used naturally |
| `searchIntent` | enum | `informational`, `commercial`, `navigational`, `transactional` |
| `category` | string | Primary taxonomy, e.g. Amazon, Flipkart, Ecommerce |
| `subcategory` | string | Narrow topic within the category |
| `featuredImage` | object/null | `{ src, alt, width, height }`; alt required for meaningful images |
| `blocks` | block[] | Ordered article content, see below |
| `author` | object | `{ name, role }`; must represent a real approved author |
| `publishedAt` | ISO date/null | Required if published |
| `updatedAt` | ISO date/null | Must not predate published date |
| `readingTimeMinutes` | integer | Recomputed from text during generation; stored value optional |
| `tableOfContents` | object[] | Derived from H2/H3 block IDs |
| `relatedIds` | string[] | Existing published records only |
| `internalLinks` | object[] | `{ label, path }`, validated against site routes |
| `faq` | object[] | `{ question, answer }`; visible FAQ content, no automatic rich-result claims |
| `sources` | object[] | `{ label, url, checkedAt }`; prefer platform/official sources |
| `status` | enum | `draft` or `published` |

## Body blocks

`paragraph` has `text`; `heading` has `level` (2 or 3), `id`, `text`; `list` has `items`; `callout` has `title` and `text`. HTML is escaped at render time. Contextual internal links use explicit `internalLinks` entries rather than untrusted raw HTML in the content record. Future CMS rich text must be sanitized before generation.

## Publication rules

The generator checks required metadata, unique paths and slugs, valid dates, image alt text, heading IDs, reference IDs, and internal links. Drafts remain source records but are omitted from HTML, navigation, sitemap, and related cards. Updated dates change only after a substantive review. Reading time and table of contents are derived from the body to avoid drift.

## Sanity mapping if adopted later

Create Sanity document schemas for each content type, with shared SEO and editorial field groups. Use slug validation, image alt validation, references for related content, category/subcategory taxonomies, and a `publishedAt` workflow. Sanity `_createdAt` is not a publication date. Use authenticated Studio roles and a server-side read token only where private drafts are needed. The static generator should consume an adapter output matching this schema, so templates and routes do not change with the CMS.
