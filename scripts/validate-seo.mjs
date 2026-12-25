import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const APP_DIR = path.join(ROOT, ".next", "server", "app");
const PUBLIC_DIR = path.join(ROOT, "public");

const errors = [];
const warnings = [];

function fail(msg) {
  errors.push(msg);
}

function warn(msg) {
  warnings.push(msg);
}

function readIfExists(filePath) {
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : null;
}

function decodeHtmlEntities(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'");
}

function discoverHtmlRoutes() {
  const routes = [];
  const candidates = [
    { route: "/", file: path.join(APP_DIR, "index.html") },
    { route: "/projects/agentic-rag", file: path.join(APP_DIR, "projects", "agentic-rag.html") },
    { route: "/projects/transcribe-pro", file: path.join(APP_DIR, "projects", "transcribe-pro.html") },
  ];

  for (const candidate of candidates) {
    if (!fs.existsSync(candidate.file)) {
      fail(`Missing prerendered HTML for route "${candidate.route}" at ${candidate.file}`);
    } else {
      routes.push(candidate);
    }
  }
  return routes;
}

function checkRequiredPublicAssets() {
  const assets = [
    "icon.png",
    "apple-icon.png",
    "images/devaraj-hero.jpg",
    "images/devaraj-avatar.jpg",
    "images/devaraj.jpg",
    "og-image.png",
    "resume/Devaraj_M_Resume.pdf",
    "google5e6277bc719db4f0.html",
    "BingSiteAuth.xml",
  ];
  for (const rel of assets) {
    const full = path.join(PUBLIC_DIR, rel);
    if (!fs.existsSync(full) || fs.statSync(full).size === 0) {
      fail(`Missing or empty public asset: public/${rel}`);
    }
  }

  const indexNowFiles = fs.readdirSync(PUBLIC_DIR).filter((name) => /^[a-f0-9]{32}\.txt$/.test(name));
  if (indexNowFiles.length !== 1) {
    fail(`Expected exactly 1 IndexNow key file in public/, found ${indexNowFiles.length}`);
  } else {
    const keyFile = indexNowFiles[0];
    const expectedKey = keyFile.replace(/\.txt$/, "");
    const actualKey = fs.readFileSync(path.join(PUBLIC_DIR, keyFile), "utf8").trim();
    if (actualKey !== expectedKey) {
      fail(`IndexNow key file public/${keyFile} content does not match filename`);
    }
  }
}

function checkGeneratedCrawlFiles() {
  const robotsBody = readIfExists(path.join(APP_DIR, "robots.txt.body"));
  if (!robotsBody) {
    fail("Missing generated .next/server/app/robots.txt.body");
  } else {
    if (!/Sitemap:\s*https:\/\/\S+\/sitemap\.xml/i.test(robotsBody)) {
      fail("robots.txt is missing a valid HTTPS Sitemap directive");
    }
    if (/localhost/i.test(robotsBody)) {
      fail("robots.txt contains a localhost URL");
    }
    for (const bot of ["Googlebot", "Bingbot"]) {
      const blockRegex = new RegExp(`User-Agent:\\s*${bot}[\\s\\S]*?(?=\\n\\n|User-Agent:|$)`, "i");
      const match = robotsBody.match(blockRegex);
      if (match && /Disallow:\s*\/\s*$/im.test(match[0])) {
        fail(`robots.txt accidentally blocks ${bot} with Disallow: /`);
      }
    }
  }

  const sitemapBody = readIfExists(path.join(APP_DIR, "sitemap.xml.body"));
  if (!sitemapBody) {
    fail("Missing generated .next/server/app/sitemap.xml.body");
  } else {
    if (!sitemapBody.includes("<urlset") || !sitemapBody.includes("</urlset>")) {
      fail("sitemap.xml is not valid XML urlset markup");
    }
    const locs = [...sitemapBody.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    if (locs.length < 3) {
      fail(`sitemap.xml expected >= 3 URLs, found ${locs.length}`);
    }
    for (const loc of locs) {
      if (!loc.startsWith("https://")) fail(`sitemap.xml URL is not HTTPS: ${loc}`);
      if (/localhost/i.test(loc)) fail(`sitemap.xml contains localhost URL: ${loc}`);
    }
    const imgLocs = [...sitemapBody.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map((m) => m[1]);
    if (imgLocs.length < 2) {
      fail(`sitemap.xml expected >= 2 <image:loc> entries for Google Image discovery, found ${imgLocs.length}`);
    }
    for (const imgLoc of imgLocs) {
      if (!imgLoc.startsWith("https://")) fail(`sitemap.xml image URL is not HTTPS: ${imgLoc}`);
      if (/localhost/i.test(imgLoc)) fail(`sitemap.xml image URL contains localhost: ${imgLoc}`);
      const rel = new URL(imgLoc).pathname.replace(/^\/+/, "");
      if (!fs.existsSync(path.join(PUBLIC_DIR, rel))) {
        fail(`sitemap.xml references missing public image: public/${rel}`);
      }
    }
  }

  for (const geoFile of ["llms.txt.body", "llms-full.txt.body", "manifest.webmanifest.body"]) {
    const body = readIfExists(path.join(APP_DIR, geoFile));
    if (!body || body.trim().length < 50) {
      fail(`Missing or unexpectedly short generated file: .next/server/app/${geoFile}`);
    }
    if (body && /localhost/i.test(body)) {
      fail(`Generated file ${geoFile} contains localhost URL`);
    }
  }
}

function validateHtmlRoute({ route, file }, validRouteSet, titlesSeen, descriptionsSeen) {
  const html = fs.readFileSync(file, "utf8");

  // HTML lang & main landmark
  if (!/<html[^>]*\blang="[^"]+"/i.test(html)) {
    fail(`${route}: <html> is missing a lang attribute`);
  }
  if (!/<main\b/i.test(html)) {
    fail(`${route}: missing <main> landmark`);
  }

  // Title
  const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
  const title = titleMatch ? decodeHtmlEntities(titleMatch[1].trim()) : "";
  if (!title) {
    fail(`${route}: missing <title>`);
  } else {
    if (titlesSeen.has(title)) fail(`${route}: duplicate <title> "${title}" (also on ${titlesSeen.get(title)})`);
    titlesSeen.set(title, route);
    if (title.length > 70) warn(`${route}: title is ${title.length} chars (>70 may truncate)`);
  }

  // Meta description
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const desc = descMatch ? decodeHtmlEntities(descMatch[1].trim()) : "";
  if (!desc) {
    fail(`${route}: missing meta description`);
  } else {
    if (descriptionsSeen.has(desc)) {
      fail(`${route}: duplicate meta description (also on ${descriptionsSeen.get(desc)})`);
    }
    descriptionsSeen.set(desc, route);
    if (desc.length > 170) warn(`${route}: meta description is ${desc.length} chars (>170 may truncate)`);
  }

  // Canonical
  const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
  if (!canonicalMatch) {
    fail(`${route}: missing canonical link`);
  } else {
    const canonical = canonicalMatch[1];
    if (!canonical.startsWith("https://")) fail(`${route}: canonical is not HTTPS (${canonical})`);
    if (/localhost/i.test(canonical)) fail(`${route}: canonical points to localhost (${canonical})`);
  }

  // OG & Twitter basics
  if (!/<meta\s+property="og:image"\s+content="https:\/\/[^"]+"/i.test(html)) {
    fail(`${route}: missing absolute HTTPS og:image`);
  }
  if (!/<meta\s+name="twitter:card"\s+content="[^"]+"/i.test(html)) {
    fail(`${route}: missing twitter:card meta tag`);
  }

  // Heading hierarchy (single H1, no skipped levels > +1)
  const headings = [...html.matchAll(/<h([1-6])\b[^>]*>/gi)].map((m) => Number(m[1]));
  const h1Count = headings.filter((h) => h === 1).length;
  if (h1Count !== 1) fail(`${route}: expected exactly 1 <h1>, found ${h1Count}`);
  for (let i = 1; i < headings.length; i++) {
    if (headings[i] - headings[i - 1] > 1) {
      fail(`${route}: heading level skip detected (H${headings[i - 1]} -> H${headings[i]})`);
    }
  }

  // Image alt attributes
  const images = [...html.matchAll(/<img\b([^>]*)>/gi)];
  for (const img of images) {
    if (!/\balt="[^"]*"/i.test(img[1])) {
      fail(`${route}: <img> missing alt attribute`);
    }
  }

  // Internal link integrity
  const hrefs = [...html.matchAll(/<a\b[^>]*\bhref="(\/[^"#?]*)/gi)].map((m) => m[1]);
  for (const href of new Set(hrefs)) {
    if (href === "/" || validRouteSet.has(href)) continue;
    if (href === "/llms.txt" || href === "/llms-full.txt" || href === "/sitemap.xml" || href === "/robots.txt") continue;
    const publicPath = path.join(PUBLIC_DIR, href.replace(/^\/+/, ""));
    if (!fs.existsSync(publicPath)) {
      fail(`${route}: broken internal link "${href}"`);
    }
  }

  // Basic accessibility: buttons should have aria-label or non-empty text
  const buttons = [...html.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/gi)];
  for (const btn of buttons) {
    const attrs = btn[1];
    const innerText = btn[2].replace(/<[^>]+>/g, "").trim();
    if (!/\baria-label="[^"]+"/i.test(attrs) && !innerText) {
      fail(`${route}: <button> lacks visible text and aria-label`);
    }
  }

  // JSON-LD validation
  const ldMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  if (ldMatches.length === 0) {
    fail(`${route}: missing application/ld+json script`);
  }
  const isoDateTimeRe = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:\d{2})$/;
  const isoDateRe = /^\d{4}(-\d{2}(-\d{2})?)?$/;

  for (const match of ldMatches) {
    let data;
    try {
      data = JSON.parse(match[1]);
    } catch (err) {
      fail(`${route}: invalid JSON-LD (${err.message})`);
      continue;
    }
    if (data["@context"] !== "https://schema.org") {
      fail(`${route}: JSON-LD @context must be https://schema.org`);
    }
    const nodes = data["@graph"] ?? [data];
    for (const node of nodes) {
      const type = node["@type"];
      if (type === "ProfilePage" && node.dateModified && !isoDateTimeRe.test(node.dateModified)) {
        fail(`${route}: ProfilePage.dateModified must be ISO 8601 datetime with timezone (got "${node.dateModified}")`);
      }
      if (type === "WebSite" && node.dateModified && !isoDateTimeRe.test(node.dateModified)) {
        fail(`${route}: WebSite.dateModified must be ISO 8601 datetime with timezone (got "${node.dateModified}")`);
      }
      if (type === "CreativeWork" && node.datePublished && !isoDateRe.test(node.datePublished)) {
        fail(`${route}: CreativeWork.datePublished must be ISO 8601 date (got "${node.datePublished}")`);
      }
      if (type === "Person" && Array.isArray(node.hasCredential)) {
        for (const cred of node.hasCredential) {
          if (cred.dateCreated && !isoDateRe.test(cred.dateCreated)) {
            fail(`${route}: Credential.dateCreated must be ISO 8601 date (got "${cred.dateCreated}")`);
          }
        }
      }
      if (type === "FAQPage") {
        const plainHtml = decodeHtmlEntities(html);
        for (const q of node.mainEntity ?? []) {
          if (!q.name || !plainHtml.includes(q.name)) {
            fail(`${route}: FAQPage question not visibly present in HTML ("${q.name}")`);
          }
        }
      }
      if (type === "BreadcrumbList") {
        const items = node.itemListElement ?? [];
        if (items.length < 2) fail(`${route}: BreadcrumbList has fewer than 2 items`);
      }
    }
  }
}

function main() {
  if (!fs.existsSync(APP_DIR)) {
    console.error("Build output not found (.next/server/app). Run `npm run build` first.");
    process.exit(1);
  }

  checkRequiredPublicAssets();
  checkGeneratedCrawlFiles();

  const routes = discoverHtmlRoutes();
  const validRouteSet = new Set(routes.map((r) => r.route));
  const titlesSeen = new Map();
  const descriptionsSeen = new Map();

  for (const r of routes) {
    validateHtmlRoute(r, validRouteSet, titlesSeen, descriptionsSeen);
  }

  console.log(`Validated ${routes.length} HTML routes, crawl files, assets, and JSON-LD.`);
  if (warnings.length > 0) {
    console.log("\nWarnings:");
    for (const w of warnings) console.log(`  [WARN] ${w}`);
  }
  if (errors.length > 0) {
    console.error("\nErrors:");
    for (const e of errors) console.error(`  [ERROR] ${e}`);
    process.exit(1);
  }
  console.log("SEO / GEO / AEO validation PASSED.");
}

main();
