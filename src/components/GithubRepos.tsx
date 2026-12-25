"use client";
import { useEffect, useState } from "react";
import { fetchRepos, type Repo } from "@/lib/github";
import { Section } from "./Reveal";
export function GithubRepos({ user }: { user: string }) {
  const [repos, setRepos] = useState<Repo[] | null>(null); const [err, setErr] = useState("");
  useEffect(() => { const c = new AbortController(); fetchRepos(user, c.signal).then(setRepos).catch(e => e.name !== "AbortError" && setErr(e.message)); return () => c.abort(); }, [user]);
  return (<Section id="github" label="github" title="Live from GitHub">
    {err ? <p role="alert" className="text-mute">{err}</p> : !repos ? <p className="text-mute">Loading repositories…</p> : repos.length === 0 ? <p className="text-mute">No public repositories yet.</p> :
    <ul className="grid gap-4 md:grid-cols-3">{repos.map(r => <li key={r.id}><a href={r.html_url} target="_blank" rel="noopener noreferrer" className="card block h-full p-4"><h3 className="font-medium">{r.name}</h3><p className="mt-1 text-sm text-mute">{r.description}</p><p className="mt-2 font-mono text-xs text-accent">{r.language ? `${r.language} · ` : ""}★ {r.stargazers_count}</p></a></li>)}</ul>}
  </Section>);
}
