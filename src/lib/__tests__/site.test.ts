import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { resolveSiteUrl } from "@/lib/site";

const ORIGINAL_ENV = { ...process.env };

describe("resolveSiteUrl", () => {
  beforeEach(() => {
    vi.resetModules();
    delete process.env.NEXT_PUBLIC_SITE_URL;
    delete process.env.VERCEL_PROJECT_PRODUCTION_URL;
    delete process.env.VERCEL_URL;
  });

  afterEach(() => {
    process.env = { ...ORIGINAL_ENV };
  });

  it("prefers NEXT_PUBLIC_SITE_URL and strips trailing slashes", () => {
    process.env.NEXT_PUBLIC_SITE_URL = " https://example.com/// ";
    process.env.VERCEL_PROJECT_PRODUCTION_URL = "prod.vercel.app";
    expect(resolveSiteUrl()).toBe("https://example.com");
  });

  it("prepends https:// when protocol is omitted", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "portfolio.example.dev/";
    expect(resolveSiteUrl()).toBe("https://portfolio.example.dev");
  });

  it("falls back to VERCEL_PROJECT_PRODUCTION_URL before VERCEL_URL", () => {
    process.env.VERCEL_PROJECT_PRODUCTION_URL = "devaraj.vercel.app";
    process.env.VERCEL_URL = "preview-abc.vercel.app";
    expect(resolveSiteUrl()).toBe("https://devaraj.vercel.app");
  });

  it("falls back to VERCEL_URL on preview deployments", () => {
    process.env.VERCEL_URL = "preview-abc.vercel.app";
    expect(resolveSiteUrl()).toBe("https://preview-abc.vercel.app");
  });

  it("falls back to production URL when no env vars are set", () => {
    expect(resolveSiteUrl()).toBe("https://devaraj.vercel.app");
  });
});
