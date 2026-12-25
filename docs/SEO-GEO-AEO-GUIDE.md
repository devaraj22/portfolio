# SEO, GEO & AEO Guide — Devaraj M Portfolio

> **Important disclaimer:** SEO, GEO, and AEO are ongoing engineering and content processes. Nothing in this guide guarantees Google rankings, indexing speed, traffic, Featured Snippets, or AI-generated citations.

---

## 1. SEO Architecture

| Layer | Implementation | File |
| --- | --- | --- |
| **Canonical origin** | Single deterministic resolver (`NEXT_PUBLIC_SITE_URL` → `VERCEL_PROJECT_PRODUCTION_URL` → `VERCEL_URL` → `https://devaraj.vercel.app`) | `src/lib/site.ts` |
| **Global metadata** | `title.template`, `description`, `keywords`, `authors`, `robots`, `googleBot`, `en_IN` OpenGraph, Twitter/X card, `llms.txt` alternate links | `src/app/layout.tsx` |
| **Static case-study pages** | Dedicated SSG pages with unique titles, descriptions, canonicals, and breadcrumbs | `src/app/projects/[slug]/page.tsx` |
| **Social preview card** | Static `1200x630` PNG brand card (zero runtime cold start) | `public/og-image.png` |
| **Crawl files** | Dynamic `robots.txt`, `sitemap.xml` (with Next.js 15 Image Sitemap `<image:loc>` entries), and `manifest.webmanifest` | `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/manifest.ts` |
| **404 handling** | Branded HTTP `404` page with links back to `/` and project case studies | `src/app/not-found.tsx` |
| **Security & headers** | `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `X-Frame-Options: SAMEORIGIN`, `poweredByHeader: false`, `images.formats: ["image/avif", "image/webp"]` | `next.config.js` |

### Heading Hierarchy & Semantic HTML
- Every route has exactly **one `<h1>`**, logical `H1 → H2 → H3` order, `<main>`, `<header>`, `<nav aria-label="...">`, `<article>`, `<ol>`/`<ul>` with direct `<li>` children, and a keyboard `Skip to content` link.
- All external `target="_blank"` links include `rel="noopener noreferrer"`.

---

## 2. GEO (Generative Engine Optimization) Implementation

GEO focuses on making verified, unambiguous facts easy for AI search and retrieval systems to parse and accurately summarize:

- **Single source of truth:** `src/data/portfolio.ts` drives the UI, case studies, JSON-LD, `/llms.txt`, and `/llms-full.txt`, eliminating conflicting facts across pages.
- **Machine-readable context files:**
  - `https://devaraj.vercel.app/llms.txt` — concise summary profile and canonical links (`src/app/llms.txt/route.ts`).
  - `https://devaraj.vercel.app/llms-full.txt` — expanded factual corpus including project architectures, capabilities, skills, internship highlights, research, certifications, and FAQs (`src/app/llms-full.txt/route.ts`).
- **Consistent entity identity:** Canonical name (`Devaraj M`), alternate handle (`devaraj22`), institution (`SSM Institute of Engineering and Technology`), completed internship (`AmperePro Engineers India Pvt. Ltd.`, `10 July 2026 – 10 October 2026`), and verified `sameAs` links (`github.com/devaraj22`, `linkedin.com/in/m-devaraj`).
- **Verifiable accuracy:** Completed internship is never mislabeled as current employment (`worksFor` is intentionally omitted); paper presentation is modeled as a presentation, not a peer-reviewed journal publication.

---

## 3. AEO (Answer Engine Optimization) Implementation

- Visible `#faq` section (`src/components/Sections.tsx`) built with native SSR-rendered `<details>/<summary>` elements so all answers remain crawlable even when collapsed.
- Covers core question intents in concise, answer-first prose:
  - Identity (`Who is Devaraj M?`)
  - Internship experience (`What internship experience does Devaraj M have?`)
  - Projects built (`What AI and Generative AI projects has Devaraj M built?`)
  - Problems solved (`What problems do Devaraj M's projects solve?`)
  - Technical concept definition (`What is Agentic Hybrid RAG?`)
  - Core technical stack (`What is Devaraj M's core technical stack?`)
  - Hackathons & research (`What hackathons and research has Devaraj M completed?`)
  - Contact & availability (`How can recruiters contact Devaraj M for AI/ML or software roles?`)
- `FAQPage` JSON-LD is generated **directly from `portfolioData.faq`**, ensuring 1-to-1 parity with visible page text.

---

## 4. Schema Markup Details (`src/lib/structuredData.ts`)

All JSON-LD blocks are escaped with `safeJsonLd()` (`<` → `\u003c`) to prevent script injection.

| Route | Schema.org `@graph` Types | Notes |
| --- | --- | --- |
| `/` | `Person`, `WebSite`, `ProfilePage`, `ItemList` → `SoftwareSourceCode`, `CreativeWork`, `FAQPage` | `dateModified` uses full ISO 8601 datetime with timezone (`+05:30`) for Google `ProfilePage` validation; `Person.image` and `ProfilePage.primaryImageOfPage` emit typed `ImageObject`s; `dateCreated` (`2026-10-10`) and `datePublished` (`2024-01`) use ISO 8601 |
| `/projects/[slug]` | `WebPage`, `BreadcrumbList`, `SoftwareSourceCode`, `Person` | Includes `isPartOf`, `mainEntity`, ISO 8601 `dateModified`, `primaryImageOfPage`, `sameAs` links, and `codeRepository` URLs |

No fabricated ratings, reviews, pricing, or fake metrics are emitted anywhere.

---

## 5. Sitemap & Robots Configuration

- **Sitemap:** `https://devaraj.vercel.app/sitemap.xml` includes `/`, `/projects/agentic-rag`, `/projects/transcribe-pro`, and `/resume/Devaraj_M_Resume.pdf` with deterministic `lastmod` from `portfolioData.lastUpdated`, plus native Google Image Sitemap `<image:loc>` entries (`devaraj-hero.jpg`, `devaraj.jpg`, `og-image.png`).
- **Robots:** `https://devaraj.vercel.app/robots.txt` declares `Host:` and `Sitemap:` using the resolved production URL and never emits `localhost`.

---

## 6. Search Console & Bing Webmaster Tools Setup

| Platform | Verification File | Status |
| --- | --- | --- |
| **Google Search Console** | `public/google5e6277bc719db4f0.html` | Deployed & serving HTTP `200` (URL prefix property `https://devaraj.vercel.app/`) |
| **Bing Webmaster Tools** | `public/BingSiteAuth.xml` | Deployed & serving HTTP `200` (verified) |
| **IndexNow (Bing / DuckDuckGo / Yandex)** | `public/a9cbbc31a9763811d97002b6ddf9d0c5.txt` | Public verification key + automatic `main` push ping (`npm run indexnow`) |

Do **not** remove these verification files from `public/`, or verification will fail. Optional meta-tag verification is also supported via `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` in Vercel Environment Variables. *(Note: Google does not use IndexNow — it discovers updates via `sitemap.xml`.)*

---

## 7. AI Crawler Policy (Search vs Training)

`src/app/robots.ts` currently **allows** all major search and AI crawlers. Keep these two categories conceptually separate before making any future policy change:

| Category | Crawlers | Implication of Blocking |
| --- | --- | --- |
| **Search & live retrieval** | `Googlebot`, `Bingbot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Perplexity-User`, `DuckAssistBot` | Blocking removes or degrades discovery and live citations in search results and AI answer engines |
| **AI model training / extended use** | `GPTBot`, `ClaudeBot`, `Claude-Web`, `Google-Extended`, `Applebot-Extended`, `CCBot` | Blocking requests opt-out from foundation model training datasets (note: robots directives are voluntary); does not automatically remove Google/Bing web search listings |

**Policy rule:** Do not disallow or modify crawler groups in `src/app/robots.ts` without explicitly deciding whether you want to remain open to model training or restrict training bots while keeping search/retrieval bots allowed. Allowing crawlers never guarantees indexing or AI recommendations.

---

## 8. Performance & Core Web Vitals

| Target Metric | Goal | Current Optimizations |
| --- | --- | --- |
| **LCP** | `<= 2.5s` | Hero wrapper renders at `opacity: 1` immediately; `next/font/google` with `display: "swap"`; static SSG pages; `103 kB` shared first-load JS |
| **INP** | `<= 200ms` | Minimal client JS (`/` `8.5 kB` route chunk); lightweight Framer Motion transitions respecting `prefers-reduced-motion`; zero third-party analytics/ad scripts |
| **CLS** | `<= 0.1` | Font metrics handled by `next/font`; fixed aspect cards; `CountUp` SSRs final numeric values immediately so numbers do not jump on load |

Static compression, HTTP/2+, and global CDN caching are handled natively by Vercel.

---

## 9. Validation Procedures

### Automated (Local & CI)
Run after `npm run build`:
```powershell
npm run validate:seo
```
`scripts/validate-seo.mjs` validates built HTML in `.next/server/app/`:
- Unique `<title>` and `<meta name="description">` (with truncation warnings)
- HTTPS canonical URLs (zero `localhost` leaks)
- OpenGraph `og:image` and `twitter:card`
- Single `<h1>` and valid heading hierarchy (no skipped levels)
- `<img>` `alt` attributes, `<html lang>`, `<main>` landmark, and `<button>` labels
- Internal link integrity across routes and `public/`
- Valid `robots.txt` (confirms `Googlebot`/`Bingbot` are not blocked), `sitemap.xml` (including `>= 2` HTTPS `<image:loc>` entries existing under `public/`), `manifest.webmanifest`, `llms.txt`, and `llms-full.txt`
- Valid JSON-LD parsing, ISO 8601 dates (`ProfilePage.dateModified` requires full datetime with timezone), and `FAQPage` parity with visible HTML

### Manual External Validators
- **Google Rich Results Test:** https://search.google.com/test/rich-results?url=https%3A%2F%2Fdevaraj.vercel.app%2F
- **Schema Markup Validator:** https://validator.schema.org/#url=https%3A%2F%2Fdevaraj.vercel.app%2F
- **PageSpeed Insights:** https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fdevaraj.vercel.app%2F

---

## 10. Analytics Readiness & Future Roadmap

### Analytics (Opt-In Only)
No tracking scripts, cookies, or third-party analytics are installed by default. If you later choose to add **Google Analytics 4** or **Vercel Web Analytics**:
- Store public measurement IDs in environment variables (e.g., `NEXT_PUBLIC_GA_MEASUREMENT_ID`).
- Review privacy obligations and add a concise privacy notice / consent flow where required before enabling tracking.

### Future Optimization Roadmap
1. **Bidirectional `sameAs`:** Add `https://devaraj.vercel.app` to your GitHub (`devaraj22`) and LinkedIn (`m-devaraj`) profiles.
2. **Project repository hygiene:** Clean tracked `.env` / `storage/history.json` files inside `devaraj22/Transcribe-pro` before deciding whether to make it public.
3. **Resume cross-link:** Completed — `public/resume/Devaraj_M_Resume.pdf` now includes a clickable `https://devaraj.vercel.app` header link.
4. **Lighthouse CI (optional):** Add a lightweight scheduled or PR check against Vercel Preview URLs once you want automated Core Web Vitals budgets.
5. **Expand case studies:** Add screenshots (`public/images/*` with descriptive `alt` text), measured benchmarks, and new verified projects as you build them — then update `lastUpdated` in `src/data/portfolio.ts`.
