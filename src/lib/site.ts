const FALLBACK_SITE_URL = "https://devaraj.vercel.app";

function normalizeUrl(raw: string): string {
  const trimmed = raw.trim().replace(/\/+$/, "");
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return normalizeUrl(explicit);

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) return normalizeUrl(vercelProd);

  const vercelPreview = process.env.VERCEL_URL?.trim();
  if (vercelPreview) return normalizeUrl(vercelPreview);

  return FALLBACK_SITE_URL;
}
