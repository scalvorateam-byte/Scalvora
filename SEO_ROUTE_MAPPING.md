# SCALVORA route mapping

The current site is static HTML. New content routes are generated as folders containing `index.html`; the static host must serve directory indexes. All ten original routes remain in the build. `/about/` currently refreshes to the existing `/about.html`; configure a host-level permanent redirect when the final hosting setup is known.

| Requested route | Source/output | Status and purpose |
|---|---|---|
| `/` | `index.html` | Existing homepage preserved; links to new learning hubs |
| `/about/` | `about/index.html` → `about.html` | Working compatibility alias; existing About layout preserved |
| `/contact/` | `contact/index.html` | New WhatsApp contact page |
| `/services/` | `services/index.html` | New overview; eight original `services/*.html` routes remain |
| `/portfolio/` | `portfolio/index.html` | New parent-company portfolio overview; homepage portfolio remains |
| `/blog/` | `blog/index.html` | New article hub |
| `/resources/` | `resources/index.html` | New downloadable resources hub |
| `/free-tools/` | `free-tools/index.html` | New tool hub |
| `/amazon-services/` | `amazon-services/index.html` | Amazon service overview |
| `/flipkart-services/` | `flipkart-services/index.html` | Flipkart service overview |
| `/amazon-learning/` | `amazon-learning/index.html` | Amazon Learning Hub |
| `/flipkart-learning/` | `flipkart-learning/index.html` | Flipkart Learning Hub |
| `/ecommerce-guides/` | `ecommerce-guides/index.html` | Cross-platform guide hub |
| `/amazon-seller-account-setup/` | `amazon-seller-account-setup/index.html` | New Amazon onboarding overview |
| `/amazon-product-listing/` | `amazon-product-listing/index.html` | New Amazon listing overview; links to the existing detail page |
| `/amazon-complete-launch/` | `amazon-complete-launch/index.html` | New coordinated launch overview |
| `/flipkart-seller-account-setup/` | `flipkart-seller-account-setup/index.html` | New Flipkart onboarding overview |
| `/flipkart-product-listing/` | `flipkart-product-listing/index.html` | New Flipkart listing overview; links to the existing detail page |
| `/flipkart-complete-launch/` | `flipkart-complete-launch/index.html` | New coordinated launch overview |
| `/blog/:slug/` | `blog/<slug>/index.html` | Four initial published guides; generated from content records |
| `/free-tools/:slug/` | `free-tools/<slug>/index.html` | One working contribution calculator |
| `/resources/:slug/` | `resources/<slug>/index.html` | One downloadable CSV checklist |
| `/industry-guides/:slug/` | `industry-guides/<slug>/index.html` | One beauty and personal care guide |
| `/industry-guides/` | `industry-guides/index.html` | Additional parent hub for industry discovery |

## Existing service URLs kept intact

`/services/seller-account-setup.html`, `/services/amazon-product-listing.html`, `/services/flipkart-product-listing.html`, `/services/amazon-account-management.html`, `/services/flipkart-account-management.html`, `/services/meta-ads-management.html`, `/services/social-media-management.html`, and `/services/web-development.html` all remain available with their current design and behavior.

## SEO routing notes

- Current repository does not identify a production hostname. Absolute canonical and sitemap URLs need that decision first.
- The new Amazon and Flipkart product listing overviews use distinct content and link to the original detail pages. Review query overlap and choose a primary search URL after production search data is available.
- `/about/` should become a 301/308 host redirect to `/about.html` or the inverse once the canonical URL policy is decided. The HTML refresh keeps the route functional in a plain static server.
- Unknown dynamic slugs are not generated and should return the host's normal 404. Draft records do not receive routes.
- `:slug` is a build-time pattern, not a React Router declaration. This supports direct loading and crawling without client-side rendering.
