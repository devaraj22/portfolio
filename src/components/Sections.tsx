import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import type { PortfolioData } from "@/types/portfolio";
import { Reveal, Section } from "./Reveal";
import { CountUp } from "./CountUp";
import { SocialIcon } from "./SocialIcon";
type P = { d: PortfolioData };

export const About = ({ d }: P) => (
  <section id="about" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-12 md:px-10 md:py-16"><div className="grid gap-8 lg:grid-cols-[.75fr_1.25fr]">
    <Reveal><h2 className="text-6xl font-medium tracking-tighter md:text-8xl">About<br /><span className="font-accent">me</span></h2><p className="mt-8 font-mono text-[10px] uppercase tracking-[.28em] text-accent">— AI &amp; Data Science</p></Reveal>
    <div className="grid gap-6 md:grid-cols-2">{d.about.paragraphs.map((p, i) => <Reveal key={i} delay={i * .06}><p className="text-lg leading-relaxed text-mute md:text-xl">{p}</p></Reveal>)}</div>
  </div></section>);

export const Stats = ({ d }: P) => {
  const stats = [
    ["Projects", d.projects.length], ["Hackathons", d.achievements.filter(a => /hackathon/i.test(a.type)).length],
    ["Research", d.research.items.length], ["Technologies", new Set(d.skills.flatMap(c => c.items.filter(i => i.kind !== "concept").map(i => i.name))).size],
  ] as const; // all derived from data — nothing hard-coded
  return (<div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-6 md:grid-cols-4 md:px-10">
    {stats.map(([l, n]) => <Reveal key={l}><div className="card min-h-40 p-6"><p className="font-mono text-[10px] uppercase tracking-[.2em] text-mute">{l}</p><p className="mt-8 text-5xl tracking-tighter text-accent"><CountUp to={n} /></p></div></Reveal>)}</div>);
};

export const Journey = ({ d }: P) => (
  <Section id="journey" label="journey" title="Experience">
    {d.experience.length === 0 ? <p className="text-mute">Experience entries will appear here as they are added to <code className="font-mono">portfolio.ts</code>.</p> :
    <ol className="space-y-6 border-l border-line pl-6">{d.experience.map((e, i) => (
      <li key={i} className="relative">
        <span className="absolute -left-[31px] top-7 h-2.5 w-2.5 rounded-full bg-accent" aria-hidden />
        <Reveal><article className="card p-6">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-mute">
            <span className="tag">{e.type}</span>
            <span>{e.startDate} – {e.endDate ?? "Present"}</span>
            {e.location && <span className="flex items-center gap-1"><MapPin className="h-3 w-3 text-accent" />{e.location}</span>}
          </div>
          <h3 className="mt-3 text-xl font-medium">{e.title}</h3>
          <p className="text-sm font-medium text-accent">{e.organization}</p>
          <p className="mt-2 text-mute">{e.description}</p>
          {e.highlights && e.highlights.length > 0 && <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-mute">{e.highlights.map(h => <li key={h}>{h}</li>)}</ul>}
          {e.technologies && e.technologies.length > 0 && <div className="mt-4 flex flex-wrap gap-1.5">{e.technologies.map(t => <span key={t} className="tag">{t}</span>)}</div>}
        </article></Reveal>
      </li>))}</ol>}
  </Section>);

export const EducationSection = ({ d }: P) => (
  <Section id="education" label="education" title="Education">
    <div className="grid gap-4 md:grid-cols-2">{d.education.map(e => (
      <Reveal key={e.school}><article className="card p-6"><p className="font-mono text-xs text-accent">{e.start} – {e.end} · {e.status}</p>
        <h3 className="mt-2 text-xl font-medium">{e.school}</h3><p className="text-mute">{e.degree}</p>
        <p className="mt-3 flex items-center gap-1 text-sm text-mute"><MapPin className="h-3.5 w-3.5" />{e.location}{e.cgpa && <span className="ml-3 font-mono">CGPA {e.cgpa}</span>}</p></article></Reveal>))}</div>
  </Section>);

export const Skills = ({ d }: P) => (
  <Section id="skills" label="skills" title="Skills">
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{d.skills.map((c, i) => (
      <Reveal key={c.title} delay={i * 0.04}><div className="card h-full p-5"><h3 className="font-mono text-sm uppercase tracking-wider text-accent">{c.title}</h3>
        <ul className="mt-4 flex flex-wrap gap-2">{c.items.map(s => <li key={s.name} className="rounded-lg border border-line px-3 py-1 text-sm" title={s.description}>{s.name}{s.level && <span className="ml-2 text-xs text-mute">{s.level}</span>}</li>)}</ul></div></Reveal>))}</div>
  </Section>);

export const Achievements = ({ d }: P) => (
  <Section id="achievements" label="achievements" title="Hackathons & Presentations">
    <ol className="space-y-5 border-l border-line pl-6">{d.achievements.map(a => (
      <li key={a.title} className="relative">
        <span className="absolute -left-[31px] top-6 h-2.5 w-2.5 rounded-full bg-accent" aria-hidden />
        <Reveal><article className="card p-5">
          <div className="flex flex-wrap items-center gap-2"><span className="tag">{a.type}</span><span className="font-mono text-xs text-mute">{a.date}</span></div>
          <h3 className="mt-2 text-lg font-medium">{a.title}</h3><p className="text-sm text-accent">{a.organization}</p><p className="mt-2 text-mute">{a.description}</p>
        </article></Reveal>
      </li>))}</ol>
    {d.certifications.length > 0 && (
      <div className="mt-10">
        <h3 className="mb-4 font-mono text-xs uppercase tracking-[.22em] text-accent">Certifications</h3>
        <ul className="grid gap-4 md:grid-cols-2">
          {d.certifications.map(c => (
            <li key={c.name}>
              <Reveal>
                <article className="card p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="tag">Verified</span>
                    {c.date && <span className="font-mono text-xs text-mute">{c.date}</span>}
                  </div>
                  <p className="mt-2 text-lg font-medium">{c.name}</p>
                  <p className="text-sm text-accent">{c.issuer}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    )}
  </Section>);

export const Research = ({ d }: P) => (
  <Section id="research" label="research" title="Research & AI Interests">
    <div className="mb-6 flex flex-wrap gap-2">{d.research.interests.map(i => <span key={i} className="tag !text-sm !px-3 !py-1">{i}</span>)}</div>
    <div className="grid gap-4 md:grid-cols-2">{d.research.items.map(r => <Reveal key={r.title}><article className="card p-5"><p className="font-mono text-xs text-mute">{r.venue} · {r.date}</p><h3 className="mt-1 text-lg font-medium">{r.title}</h3><p className="mt-2 text-mute">{r.description}</p></article></Reveal>)}</div>
  </Section>);

export const Faq = ({ d }: P) => (
  <Section id="faq" label="quick answers" title="Frequently Asked Questions">
    <div className="grid gap-3 md:grid-cols-2">
      {d.faq.map((item) => (
        <Reveal key={item.question}>
          <details className="card group p-5 open:border-accent">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium">
              <h3>{item.question}</h3>
              <span className="shrink-0 font-mono text-lg text-accent transition-transform group-open:rotate-45" aria-hidden>+</span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-mute">{item.answer}</p>
          </details>
        </Reveal>
      ))}
    </div>
  </Section>);

export const Contact = ({ d }: P) => (
  <Section id="contact" label="contact" title={d.contact.heading}>
    <p className="max-w-xl text-mute">{d.contact.subtext}</p>
    <div className="mt-6 flex flex-wrap gap-3">
      <a className="btn btn-primary" href={`mailto:${d.personal.email}`}><Mail className="h-4 w-4" />{d.personal.email}</a>
      {d.socialLinks.filter(s => s.icon !== "mail").map(s => <a key={s.label} className="btn" href={s.url} target="_blank" rel="noopener noreferrer"><SocialIcon type={s.icon} />{s.label}</a>)}
    </div>
    {/* No form: no backend configured. Add a POST /api/contact route later and render a form here. */}
  </Section>);

export const Footer = ({ d }: P) => (
  <footer className="border-t border-line py-8 text-center font-mono text-xs text-mute">
    <nav aria-label="Footer" className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-2 px-6">
      <span>© {d.lastUpdated.slice(0, 4)} {d.personal.name}</span>
      <span aria-hidden>·</span>
      <a href={d.personal.resumeUrl} className="hover:text-accent">Resume PDF</a>
      <span aria-hidden>·</span>
      <Link href="/llms.txt" className="hover:text-accent">llms.txt</Link>
      <span aria-hidden>·</span>
      <Link href="/sitemap.xml" className="hover:text-accent">Sitemap</Link>
      <span aria-hidden>·</span>
      <a href="#top" className="hover:text-accent">Back to top ↑</a>
    </nav>
  </footer>);
