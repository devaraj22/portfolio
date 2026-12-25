import fs from "node:fs";
import path from "node:path";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://devaraj.vercel.app").replace(/\/+$/, "");
const HOST = new URL(SITE_URL).host;
const PUBLIC_DIR = path.join(process.cwd(), "public");
const DRY_RUN = process.argv.includes("--dry-run");
const KEY_RE = /^[a-zA-Z0-9-]{8,128}$/;

function resolveKey() {
  if (process.env.INDEXNOW_KEY) {
    const key = process.env.INDEXNOW_KEY.trim();
    if (!KEY_RE.test(key)) throw new Error("INDEXNOW_KEY format is invalid.");
    return key;
  }
  const matches = fs
    .readdirSync(PUBLIC_DIR)
    .filter((name) => /^[a-f0-9]{32}\.txt$/.test(name));
  if (matches.length !== 1) {
    throw new Error(`Expected exactly 1 IndexNow key file in public/, found ${matches.length}.`);
  }
  const key = matches[0].replace(/\.txt$/, "");
  const content = fs.readFileSync(path.join(PUBLIC_DIR, matches[0]), "utf8").trim();
  if (content !== key) {
    throw new Error(`Key file public/${matches[0]} content does not match its filename.`);
  }
  return key;
}

async function waitForKeyFile(keyLocation, expectedKey) {
  const maxAttempts = 12;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const res = await fetch(keyLocation, { headers: { "Cache-Control": "no-cache" } });
      if (res.ok) {
        const body = (await res.text()).trim();
        if (body === expectedKey) return true;
      }
    } catch {
      // Transient error while deployment propagates
    }
    if (attempt < maxAttempts) {
      console.log(`Waiting for ${keyLocation} (${attempt}/${maxAttempts})...`);
      await new Promise((resolve) => setTimeout(resolve, 10_000));
    }
  }
  return false;
}

async function fetchSitemapUrls() {
  const sitemapUrl = `${SITE_URL}/sitemap.xml`;
  const res = await fetch(sitemapUrl, { headers: { "Cache-Control": "no-cache" } });
  if (!res.ok) {
    throw new Error(`Failed to fetch ${sitemapUrl} (HTTP ${res.status}).`);
  }
  const xml = await res.text();
  const urls = [...new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()))];
  return urls.filter((url) => url.startsWith(`https://${HOST}/`));
}

async function main() {
  const key = resolveKey();
  const keyLocation = `${SITE_URL}/${key}.txt`;

  if (!DRY_RUN) {
    const ready = await waitForKeyFile(keyLocation, key);
    if (!ready) {
      throw new Error(`IndexNow key file not live yet at ${keyLocation}.`);
    }
  }

  const urlList = await fetchSitemapUrls();
  if (urlList.length === 0) {
    throw new Error(`No URLs found for host ${HOST} in ${SITE_URL}/sitemap.xml.`);
  }

  const payload = { host: HOST, key, keyLocation, urlList };
  if (DRY_RUN) {
    console.log("IndexNow dry run payload:");
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });
  const body = await res.text();
  if (res.status !== 200 && res.status !== 202) {
    throw new Error(`IndexNow returned HTTP ${res.status}: ${body || "(empty body)"}`);
  }
  console.log(`IndexNow accepted ${urlList.length} URL(s) (HTTP ${res.status}):`);
  for (const url of urlList) console.log(`  - ${url}`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
