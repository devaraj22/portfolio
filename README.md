# Devaraj M — Portfolio

Personal portfolio of **Devaraj M** (AI & Data Science undergraduate and former AI/ML Engineer Intern at AmperePro Engineers India Pvt. Ltd.), built with **Next.js 15 App Router**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and full **SEO / GEO / AEO** support.

- **Live site:** https://devaraj.vercel.app
- **Repository:** https://github.com/devaraj22/portfolio
- **Detailed CI/CD operations:** [docs/CI-CD-GUIDE.md](docs/CI-CD-GUIDE.md)
- **SEO / GEO / AEO guide:** [docs/SEO-GEO-AEO-GUIDE.md](docs/SEO-GEO-AEO-GUIDE.md)

> **Single source of truth:** Edit `src/data/portfolio.ts`; the UI, project case studies, JSON-LD structured data, `/llms.txt`, and `/llms-full.txt` render from it.
> - Put your resume at `public/resume/Devaraj_M_Resume.pdf` (path set in `personal.resumeUrl`).
> - Accent colour: `personal.accentColor`. GitHub sync: `NEXT_PUBLIC_ENABLE_GITHUB_SYNC=true` (see `.env.example`).
> - CMS later: change only `src/lib/getPortfolio.ts` to fetch `PortfolioData` from your API.

---

## 1. Project Architecture

```text
portfolio/
├── .github/
│   ├── workflows/ci.yml           # GitHub Actions CI (lint, typecheck, test, build, audit)
│   └── pull_request_template.md   # PR & Vercel preview verification checklist
├── docs/
│   └── CI-CD-GUIDE.md             # Operational CI/CD, security, monitoring & rollback guide
├── public/
│   ├── BingSiteAuth.xml           # Bing Webmaster Tools verification
│   ├── google5e6277bc719db4f0.html# Google Search Console verification
│   ├── icon.png                   # 512x512 round brand favicon
│   ├── apple-icon.png             # 180x180 Apple touch icon
│   ├── images/                    # Portraits & avatar (hero, headshot, avatar)
│   ├── og-image.png               # 1200x630 OpenGraph / Twitter preview image
│   └── resume/Devaraj_M_Resume.pdf# Downloadable one-page ATS-friendly resume
├── src/
│   ├── app/
│   │   ├── layout.tsx             # Global metadata, fonts, OpenGraph, robots
│   │   ├── page.tsx               # Home page + Schema.org @graph JSON-LD
│   │   ├── not-found.tsx          # Branded 404 page
│   │   ├── manifest.ts            # Web App Manifest
│   │   ├── robots.ts              # Search + AI crawler allow-list
│   │   ├── sitemap.ts             # Dynamic sitemap.xml
│   │   ├── llms.txt/route.ts      # Concise GEO summary for AI agents
│   │   ├── llms-full.txt/route.ts # Full factual corpus for AI ingestion
│   │   └── projects/[slug]/page.tsx # Static SSG case-study pages
│   ├── components/                # UI sections, Navbar, Hero, ProjectArena, Reveal, CountUp
│   ├── data/portfolio.ts          # Single source of truth for content
│   ├── lib/
│   │   ├── getPortfolio.ts        # Data-loader seam (swap for CMS/API later)
│   │   ├── github.ts              # GitHub REST API client
│   │   ├── site.ts                # Canonical URL resolver
│   │   ├── structuredData.ts      # XSS-safe Schema.org @graph & ISO 8601 helpers
│   │   └── __tests__/             # Vitest unit tests
│   └── types/portfolio.ts         # Strict TypeScript interfaces
├── .env.example                   # Public env variable template (never commit .env)
├── .eslintrc.json                 # ESLint configuration for Next.js 15
├── .nvmrc                         # Node.js major version (22)
├── next.config.js                 # Security, AVIF/WebP image, & caching headers
└── vitest.config.mts              # Vitest test configuration
```

## 2. Local Development Setup

Prerequisites: **Node.js 22.x** (see `.nvmrc`), **npm 10+/11+**, and **Git**.

```powershell
# Clone repository
git clone https://github.com/devaraj22/portfolio.git
cd portfolio

# Install exact locked dependencies
npm ci

# Optional local environment variables
Copy-Item .env.example .env.local

# Start development server at http://localhost:3000
npm run dev
```

### Quality & Test Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Next.js development server |
| `npm run lint` | Run ESLint (`next/core-web-vitals`) |
| `npm run typecheck` | Run strict TypeScript check (`tsc --noEmit`) |
| `npm test` | Run Vitest unit tests (`src/lib/__tests__`) |
| `npm run validate:seo` | Validate built HTML metadata, canonicals, JSON-LD, sitemap, robots, IndexNow key, and links |
| `npm run indexnow` | Notify IndexNow (`api.indexnow.org`) with live `sitemap.xml` URLs (Bing, Copilot, DuckDuckGo, Yandex) |
| `npm run build` | Build production bundle (11 static/SSG routes) |
| `npm run start` | Serve production build locally |
| `npm run audit:prod` | Check production dependencies for high/critical advisories |

## 3. Git Branching Strategy

- **`main`** — Production-ready code. Connected to Vercel Production (`https://devaraj.vercel.app`). Never push untested work directly to `main`.
- **`develop`** — Integration branch for staging multiple changes before promoting to `main` (optional for solo updates; create once ready).
- **`feature/*`** — New sections, case studies, SEO improvements, or tooling (e.g., `feature/add-project-cards`).
- **`fix/*`** — Bug fixes, schema fixes, or dependency patches (e.g., `fix/mobile-nav-spacing`).

Standard workflow:

```text
feature/* or fix/*  -->  Pull Request  -->  GitHub Actions CI + Vercel Preview
                    -->  Review & Verify  -->  Merge into main  -->  Vercel Production
```

## 4. CI/CD Architecture

GitHub Actions handles **quality validation** only; the native **Vercel–GitHub App integration** handles **Preview and Production deployments** so there are zero duplicate deployment pipelines.

```text
Developer Push / PR
   ├──► GitHub Actions (.github/workflows/ci.yml)
   │       ├── quality-and-build (REQUIRED): npm ci → lint → typecheck → test → build → validate:seo → artifact
   │       └── dependency-audit (advisory: 2 transitive postcss@8.4.31 inside next@15.5.31): npm audit --omit=dev
   └──► Vercel–GitHub App
           ├── feature/* / fix/* / PR  → Preview Deployment URL
           └── main (after checks)     → Production Deployment (https://devaraj.vercel.app)
```

## 5. GitHub Actions Configuration

Workflow file: [`.github/workflows/ci.yml`](.github/workflows/ci.yml)

- Triggers on pushes and pull requests targeting `main` and `develop`.
- Uses `ubuntu-latest`, Node.js from `.nvmrc` (`22`), `npm` caching, and `npm ci`.
- Uses minimal permissions (`contents: read`) and pins third-party actions to full commit SHAs (`actions/checkout`, `actions/setup-node`, `actions/upload-artifact`).
- Cancels redundant in-progress runs per branch/PR via `concurrency`.
- Uploads `.next` build manifests (7-day retention) when builds succeed.

## 6. Vercel Integration

- Production branch: **`main`**
- Live domain: **`https://devaraj.vercel.app`**
- Framework preset: **Next.js** (zero custom `vercel.json` required).
- Preview deployments are automatically created for every pushed branch and pull request.
- Do **not** configure a second deploy step inside GitHub Actions.

## 7. Environment Variable Setup

Never commit `.env` or `.env.local`. Configure variables in **Vercel Project Settings → Environment Variables** (see [`.env.example`](.env.example)):

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical origin (e.g., `https://devaraj.vercel.app`); auto-falls back to Vercel env vars or `https://devaraj.vercel.app` via `src/lib/site.ts` |
| `NEXT_PUBLIC_ENABLE_GITHUB_SYNC` | Optional | Set `true` to render live repositories from GitHub API |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Optional | Google Search Console meta tag token (HTML file verification is already committed in `public/`) |

No private API keys or server secrets are currently used by this application.

## 8. Deployment Workflow

1. Create a branch: `git checkout -b feature/<name>`
2. Make changes and run locally: `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`
3. Push branch and open a Pull Request targeting `main` (or `develop`).
4. Wait for **Lint, Typecheck, Test & Build** and **Vercel Preview** to succeed.
5. Complete the PR verification checklist in `.github/pull_request_template.md`.
6. Merge the PR — Vercel automatically promotes `main` to `https://devaraj.vercel.app`.

## 9. Troubleshooting Guide

- **`npm ci` fails in CI:** Run `npm install` locally to sync `package-lock.json` with `package.json`, verify locally, and commit the updated lockfile.
- **ESLint errors:** Run `npm run lint` locally and fix reported violations; CI intentionally fails on lint errors.
- **TypeScript errors:** Run `npm run typecheck` to inspect strict-mode failures across `src/`.
- **Build passes locally but fails on Vercel:** Check Node version matches `.nvmrc` (`22`), inspect Vercel build logs, and confirm no missing environment variables or case-sensitive import mismatches (Linux is case-sensitive; Windows is not).
- **SEO / Schema warnings:** Validate `https://devaraj.vercel.app/` with Google Rich Results Test and Schema Markup Validator; keep JSON-LD dates in ISO 8601 format (`src/lib/structuredData.ts`).

## 10. Rollback Procedure

1. **Instant rollback in Vercel (fastest, zero Git churn):** Open Vercel Dashboard → **Deployments** → find the previous green Production deployment → click **`...`** → **Instant Rollback**.
2. **Git rollback (keeps `main` history honest):**
   ```powershell
   git checkout main
   git pull origin main
   git revert <bad-commit-sha>
   git push origin main
   ```
   Wait for GitHub Actions CI and Vercel Production deployment to succeed, then verify `https://devaraj.vercel.app/`.
