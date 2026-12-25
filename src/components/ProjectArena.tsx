"use client";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { Github, ExternalLink, Search, X, ArrowRight } from "lucide-react";
import type { Project } from "@/types/portfolio";
import { Section } from "./Reveal";
type Sort = "featured" | "newest" | "category";
export function ProjectArena({ projects }: { projects: Project[] }) {
  const [cat, setCat] = useState("ALL"); const [q, setQ] = useState(""); const [sort, setSort] = useState<Sort>("featured"); const [open, setOpen] = useState<Project | null>(null);
  const cats = useMemo(() => ["ALL", ...Array.from(new Set(projects.flatMap(p => p.category)))], [projects]);
  const list = useMemo(() => {
    const t = q.toLowerCase();
    const r = projects.filter(p => (cat === "ALL" || p.category.includes(cat)) && (!t || [p.title, p.description, ...p.technologies].join(" ").toLowerCase().includes(t)));
    return [...r].sort((a, b) => sort === "featured" ? Number(!!b.featured) - Number(!!a.featured) : sort === "newest" ? (b.date ?? "").localeCompare(a.date ?? "") : a.category[0].localeCompare(b.category[0]));
  }, [projects, cat, q, sort]);
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);
  return (<Section id="projects" label="project arena" title="Project Arena">
    <div className="mb-8 flex flex-wrap items-center gap-3">
      <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">{cats.map(c => <button type="button" key={c} aria-pressed={cat === c} onClick={() => setCat(c)} className={`tag !px-3 !py-1 uppercase ${cat === c ? "!border-accent !text-accent" : ""}`}>{c}</button>)}</div>
      <label className="relative ml-auto"><span className="sr-only">Search projects</span><Search className="absolute left-2.5 top-2.5 h-4 w-4 text-mute" /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search…" className="rounded-lg border border-line bg-panel py-2 pl-8 pr-3 text-sm" /></label>
      <label><span className="sr-only">Sort</span><select value={sort} onChange={e => setSort(e.target.value as Sort)} className="rounded-lg border border-line bg-panel px-2 py-2 text-sm"><option value="featured">Featured</option><option value="newest">Newest</option><option value="category">Category</option></select></label>
    </div>
    <motion.ul layout className="grid gap-5 md:grid-cols-2">
      <AnimatePresence mode="popLayout">{list.map(p => (
        <motion.li layout key={p.id} initial={{ opacity: 1, scale: .98, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: .96, y: 12 }} transition={{ type: "spring", stiffness: 240, damping: 24 }}>
          <motion.button type="button" whileHover={{ y: -7 }} whileTap={{ scale: .985 }} onClick={() => setOpen(p)} className="card project-card group block h-full w-full overflow-hidden text-left">
            {p.image ? <Image src={p.image} alt={`${p.title} screenshot`} width={800} height={400} loading="lazy" className="h-44 w-full object-cover" /> :
              <div className="grid h-32 place-items-center border-b border-line font-mono text-3xl text-accent opacity-70 transition-transform duration-500 group-hover:scale-110" aria-hidden>{"</>"}</div>}
            <div className="p-5"><div className="flex flex-wrap gap-1.5">{p.category.map(c => <span key={c} className="tag text-accent">[{c.toUpperCase()}]</span>)}<span className="tag">{p.status}</span></div>
              <h3 className="mt-3 text-xl font-semibold">{p.title}</h3>{p.subtitle && <p className="text-sm text-accent">{p.subtitle}</p>}
              <p className="mt-2 text-mute">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">{p.technologies.map(t => <span key={t} className="tag">{t}</span>)}</div></div>
          </motion.button></motion.li>))}</AnimatePresence></motion.ul>
    {list.length === 0 && <p className="text-mute">No projects match.</p>}
    <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-mute">
      <span className="uppercase tracking-[.16em]">Case studies:</span>
      {projects.map(p => (
        <Link key={p.id} href={`/projects/${p.id}`} className="inline-flex items-center gap-1 text-fg hover:text-accent">
          {p.title} <ArrowRight className="h-3 w-3" aria-hidden />
        </Link>
      ))}
    </div>
    <AnimatePresence>{open && (
      <motion.div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
        <motion.div role="dialog" aria-modal="true" aria-label={open.title} initial={{ y: 30 }} animate={{ y: 0 }} exit={{ y: 30 }} onClick={e => e.stopPropagation()} className="card max-h-[88vh] w-full max-w-2xl overflow-y-auto p-6 hover:!transform-none">
          <div className="flex justify-between"><h3 className="text-2xl font-semibold">{open.title}</h3><button type="button" autoFocus aria-label="Close" onClick={() => setOpen(null)}><X /></button></div>
          {open.subtitle && <p className="text-accent">{open.subtitle}</p>}
          {([["Overview", open.longDescription ?? open.description], ["Problem", open.problem], ["Solution", open.solution], ["Result / Impact", open.impact]] as const).map(([h, t]) => t && <div key={h} className="mt-5"><h4 className="font-mono text-xs uppercase text-accent">{h}</h4><p className="mt-1 text-mute">{t}</p></div>)}
          {open.features && <div className="mt-5"><h4 className="font-mono text-xs uppercase text-accent">Key features</h4><ul className="mt-1 list-disc pl-5 text-mute">{open.features.map(f => <li key={f}>{f}</li>)}</ul></div>}
          {open.architecture && <div className="mt-5"><h4 className="font-mono text-xs uppercase text-accent">Architecture</h4><p className="mt-1 font-mono text-sm text-mute">{open.architecture.join(" → ")}</p></div>}
          <div className="mt-5 flex flex-wrap gap-1.5">{open.technologies.map(t => <span key={t} className="tag">{t}</span>)}</div>
          <div className="mt-6 flex flex-wrap gap-3"><Link className="btn btn-primary" href={`/projects/${open.id}`}>Case study <ArrowRight className="h-4 w-4" /></Link>{open.github && <a className="btn" href={open.github} target="_blank" rel="noopener noreferrer"><Github className="h-4 w-4" />GitHub</a>}{open.demo && <a className="btn" href={open.demo} target="_blank" rel="noopener noreferrer"><ExternalLink className="h-4 w-4" />Live demo</a>}</div>
        </motion.div></motion.div>)}</AnimatePresence>
  </Section>);
}
