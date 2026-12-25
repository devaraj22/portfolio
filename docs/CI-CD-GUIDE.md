# CI/CD Operations Guide — Devaraj M Portfolio

This document complements [`README.md`](../README.md) with operational details for GitHub Actions, Vercel integration, security hardening, deployment verification, monitoring, and rollback.

---

## 1. Current Infrastructure Snapshot

| Component | Status | Notes |
| --- | --- | --- |
| **Repository** | `https://github.com/devaraj22/portfolio` | Public, default branch `main` |
| **Hosting** | Vercel–GitHub App | Live at `https://devaraj.vercel.app` (auto-deploy on `main`) |
| **CI Pipeline** | `.github/workflows/ci.yml` | Runs lint, typecheck, unit tests, build, and dependency audit |
| **Node.js** | `22.x` (`.nvmrc`) | Verified compatible with Next.js `15.5.31` |
| **Unit Tests** | Vitest (`npm test`) | `vitest@^5.1.2` testing pure logic in `src/lib/` (`site.ts`, `structuredData.ts`, `github.ts`) |
| **Linting** | ESLint (`npm run lint`) | `eslint@^8.57.1` + `eslint-config-next@^15.5.31` |
| **Dependabot** | Active (GitHub managed) | Advisories reduced from 9 npm / 30 Dependabot alerts to 2 transitive `postcss@8.4.31` inside `next@15.5.31` |
| **Secrets in CI** | None required | Workflow uses `permissions: contents: read` only |

---

## 2. CI Workflow Design (`.github/workflows/ci.yml`)

### Job 1 — `quality-and-build` (Mandatory Gate)
Runs on `ubuntu-latest` for every push and PR targeting `main` or `develop`:
1. `actions/checkout` (SHA-pinned, `persist-credentials: false`)
2. `actions/setup-node` (SHA-pinned, reads `.nvmrc`, caches `npm`)
3. `npm ci` (deterministic lockfile install)
4. `npm run lint` (ESLint)
5. `npm run typecheck` (`tsc --noEmit`)
6. `npm test` (`vitest run`)
7. `npm run build` (Next.js production build with `NEXT_TELEMETRY_DISABLED=1`)
8. `actions/upload-artifact` (SHA-pinned, 7-day retention for `.next` build manifests only)

### Job 2 — `dependency-audit` (Security Visibility)
Runs `npm audit --omit=dev --audit-level=high` without executing lifecycle scripts.
- Currently configured with `continue-on-error: true` **only because** `next@15.5.31` still bundles nested `next/node_modules/postcss@8.4.31` (2 transitive advisories; top-level `postcss` is `8.5.35`). The only automatic fix is a breaking jump to `next@16`.
- **Action required after upgrading to Next.js 16:** Change `continue-on-error: true` to `false` (or remove the line) so future high/critical production advisories block merges automatically.

### Updating Pinned Action SHAs
When upgrading any GitHub Action, inspect release notes and update both the SHA and trailing version comment together:
```powershell
gh api repos/actions/checkout/releases/latest --jq .tag_name
```

---

## 3. Manual One-Time Configuration Steps

These settings require GitHub/Vercel dashboard permissions and should be configured manually:

### A. Protect `main` in GitHub
Go to **GitHub → `devaraj22/portfolio` → Settings → Branches → Add branch ruleset** (or classic branch protection rule) for `main`:
- [x] **Require a pull request before merging**
- [x] **Require status checks to pass before merging** → select:
  - `Lint, Typecheck, Test & Build`
  - `Vercel`
- [x] **Require branches to be up to date before merging**
- [x] **Do not allow bypassing the above settings**
- [x] **Block force pushes** and **Prevent deletion**
- Optionally enable **Automatically delete head branches** in **Settings → General → Pull Requests**.

### B. Verify Vercel Production Branch
Go to **Vercel → Project Settings → Git**:
- Confirm **Production Branch** is `main`.
- Confirm **Preview Deployments** are enabled for branches/PRs.
- Under **Environment Variables**, set `NEXT_PUBLIC_SITE_URL=https://devaraj.vercel.app` (Production) so preview and production remain explicit.

### C. Create `develop` Branch (When Ready)
Once you want a two-stage integration branch (`feature/* → develop → main`):
```powershell
git checkout main
git pull origin main
git checkout -b develop
git push -u origin develop
```
Do **not** change the repository default branch from `main` without team/owner approval.

### D. Review Open Dependabot PRs
After upgrading to `next@15.5.31`, `eslint-config-next@15.5.31`, `vitest@^5.1.2`, and `@types/node@^22.20.8`, close or allow GitHub to auto-close superseded Dependabot PRs targeting older versions. Only `next/node_modules/postcss@8.4.31` remains nested inside `next@15.5.31` (requiring a planned Next.js 16 migration later).

---

## 4. Deployment Verification Checklist

Run this checklist on every **Preview** and **Production** release:

- [ ] **CI status:** GitHub Actions `Lint, Typecheck, Test & Build` is green.
- [ ] **Deployment status:** Vercel deployment completed (`Ready`).
- [ ] **Core routes return HTTP `200`:**
  - `/`
  - `/projects/agentic-rag`
  - `/projects/transcribe-pro`
  - `/resume/Devaraj_M_Resume.pdf`
  - `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`
  - `/llms.txt`, `/llms-full.txt`
  - `/og-image.png`, `/icon.png`, `/apple-icon.png`, `/images/devaraj-hero.jpg`, `/images/devaraj.jpg`, `/images/devaraj-avatar.jpg`
  - `/google5e6277bc719db4f0.html`, `/BingSiteAuth.xml`
- [ ] **404 handling:** Unknown path returns HTTP `404` with the branded `Page not found` page.
- [ ] **Assets & runtime:** No broken images, 404 chunks, hydration warnings, or browser console errors.
- [ ] **Responsive layout:** Verify desktop (`1440px`) and mobile (`390px`) navbar, hero, cards, and modals.
- [ ] **SEO / GEO / AEO:** Canonical points to `https://devaraj.vercel.app`, zero `localhost` URLs, valid JSON-LD (`ProfilePage.dateModified` uses ISO 8601 datetime with timezone), and `FAQPage` matches visible FAQ text.
- [ ] **Performance & Accessibility:** Check Lighthouse (Performance, Accessibility, Best Practices, SEO) in Chrome DevTools; verify keyboard navigation (`Skip to content`, ESC closes modal/menu).
- [ ] **Security headers:** Confirm `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN`, and no `X-Powered-By`.

---

## 5. Free-Tier Monitoring Recommendations

No paid services are required for a personal portfolio:

1. **Vercel Build Logs & Deployment Checks (Free):** Email notifications for failed production/preview deployments.
2. **Google Search Console (Free):** Crawl errors, indexing status, `Profile page` / `FAQ` / `Breadcrumbs` rich-result enhancements, and Core Web Vitals field data.
3. **Bing Webmaster Tools (Free):** Bing indexing, sitemap health, and search queries feeding Copilot / ChatGPT Search.
4. **GitHub Dependabot Alerts & Security Updates (Free):** Continuous dependency CVE alerts on `package-lock.json`.
5. **Chrome DevTools Lighthouse (Free):** On-demand audits before major releases.
6. **Optional free uptime ping:** UptimeRobot free tier or a scheduled GitHub Actions curl check if you later want automated downtime emails.

---

## 6. Security Rules & Hygiene

- Never commit `.env`, `.env.local`, tokens, or private keys (`.gitignore` already blocks `.env` and `.env*.local`).
- Do **not** prefix private secrets with `NEXT_PUBLIC_` — `NEXT_PUBLIC_*` values are bundled into public browser JavaScript.
- Keep `permissions: contents: read` in GitHub Actions; add write permissions only on specific jobs that truly need them.
- Keep third-party GitHub Actions pinned to full commit SHAs and review upgrades carefully.
- Keep verification files (`public/google5e6277bc719db4f0.html` and `public/BingSiteAuth.xml`) in place to maintain Search Console & Bing ownership.
- Keep `devaraj22/Transcribe-pro` private until tracked `frontend/.env.*` and `storage/history.json` files are reviewed and cleaned up.

---

## 7. Future DevOps Recommendations

1. **Upgrade Next.js 15 → 16.x** (replacing deprecated `next lint` with ESLint CLI and clearing nested `postcss@8.4.31`), then make `dependency-audit` mandatory (`continue-on-error: false`).
2. **Add dead-code detection** (e.g., `knip`) as the codebase grows.
3. **Add Playwright smoke tests** against the Vercel Preview URL (verifying status codes, JSON-LD parsing, mobile viewport overflow, and modal/FAQ interactions).
4. **Add GitHub CodeQL** (`javascript-typescript`) if you add API routes or server actions later.
5. **Consider enabling Vercel Web Analytics** (free hobby tier) only if you want privacy-friendly visitor metrics without third-party cookie banners.
