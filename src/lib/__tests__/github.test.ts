import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchRepos } from "@/lib/github";

describe("fetchRepos", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("returns parsed repositories from the GitHub REST API", async () => {
    const mockRepos = [
      {
        id: 1,
        name: "agentic_rag",
        description: "Agentic RAG assistant",
        html_url: "https://github.com/devaraj22/agentic_rag",
        language: "Python",
        stargazers_count: 5,
      },
    ];
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => mockRepos,
    });
    vi.stubGlobal("fetch", fetchMock);

    const result = await fetchRepos("devaraj22");
    expect(result).toEqual(mockRepos);
    expect(fetchMock).toHaveBeenCalledWith(
      "https://api.github.com/users/devaraj22/repos?sort=updated&per_page=12",
      { signal: undefined }
    );
  });

  it("throws a clear error when GitHub returns 403 or 429 rate limits", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 429, json: async () => ({}) })
    );
    await expect(fetchRepos("devaraj22")).rejects.toThrow("GitHub rate limit reached");

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 403, json: async () => ({}) })
    );
    await expect(fetchRepos("devaraj22")).rejects.toThrow("GitHub rate limit reached");
  });

  it("throws a status error on other non-OK responses", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 500, json: async () => ({}) })
    );
    await expect(fetchRepos("devaraj22")).rejects.toThrow("GitHub request failed (500)");
  });

  it("URL-encodes usernames before requesting the GitHub API", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => [] });
    vi.stubGlobal("fetch", fetchMock);
    await fetchRepos("user name/test");
    expect(fetchMock).toHaveBeenCalledWith(
      "https://api.github.com/users/user%20name%2Ftest/repos?sort=updated&per_page=12",
      { signal: undefined }
    );
  });
});
