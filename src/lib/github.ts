export interface Repo { id: number; name: string; description: string | null; html_url: string; language: string | null; stargazers_count: number }
export async function fetchRepos(user: string, signal?: AbortSignal): Promise<Repo[]> {
  const r = await fetch(`https://api.github.com/users/${encodeURIComponent(user)}/repos?sort=updated&per_page=12`, { signal });
  if (r.status === 403 || r.status === 429) throw new Error("GitHub rate limit reached. Try again later.");
  if (!r.ok) throw new Error(`GitHub request failed (${r.status})`);
  return r.json();
}
