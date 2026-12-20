import { Mail, MapPin } from "lucide-react";
import type { PortfolioData } from "@/types/portfolio";
import { Reveal, Section } from "./Reveal";
import { CountUp } from "./CountUp";
import { SocialIcon } from "./SocialIcon";
type P = { d: PortfolioData };

export const About = ({ d }: P) => (
  <section id="about" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-20 md:px-10 md:py-28"><div className="grid gap-10 lg:grid-cols-[.75fr_1.25fr]">
    <Reveal><p className="text-6xl font-medium tracking-tighter md:text-8xl">About<br /><span className="font-accent">me</span></p><p className="mt-8 font-mono text-[10px] uppercase tracking-[.28em] text-accent">— AI & Data Science</p></Reveal>
    <div className="grid gap-6 md:grid-cols-2">{d.about.paragraphs.map((p, i) => <Reveal key={i} delay={i * .08}><p className="text-lg leading-relaxed text-mute md:text-xl">{p}</p></Reveal>)}</div>
  </div></section>);

export const Stats = ({ d }: P) => {
  const stats = [
    ["Projects", d.projects.length], ["Hackathons", d.achievements.filter(a => /hackathon/i.test(a.type)).length],
    ["Research", d.research.items.length], ["Technologies", new Set(d.skills.flatMap(c => c.items.map(i => i.name))).size],
  ] as const; // all derived from data — nothing hard-coded
  return (<div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-6 md:grid-cols-4 md:px-10">
    {stats.map(([l, n]) => <Reveal key={l}><div className="card min-h-40 p-6"><p className="font-mono text-[10px] uppercase tracking-[.2em] text-mute">{l}</p><p className="mt-8 text-5xl tracking-tighter text-accent"><CountUp to={n} /></p></div></Reveal>)}</div>);
};

export const Journey = ({ d }: P) => (
  <Section id="journey" label="journey" title="My Journey">
    {d.experience.length === 0 ? <p className="text-mute">Experience entries will appear here as they are added to <code className="font-mono">portfolio.ts</code>.</p> :
    <ol className="space-y-6 border-l border-line pl-6">{d.experience.map((e, i) => (
      <Reveal key={i}><li className="relative"><span className="absolute -left-[30px] top-2 h-2.5 w-2.5 rounded-full bg-accent" />
        <p className="font-mono text-xs text-mute">{e.startDate} – {e.endDate ?? "Present"} · {e.type}</p>
        <h3 className="text-lg font-medium">{e.title} · {e.organization}</h3><p className="text-mute">{e.description}</p>
        <div className="mt-2 flex flex-wrap gap-1.5">{e.technologies?.map(t => <span key={t} className="tag">{t}</span>)}</div></li></Reveal>))}</ol>}
  </Section>);

export const EducationSection = ({ d }: P) => (
  <Section id="education" label="education" title="Education">
    <div className="grid gap-4 md:grid-cols-2">{d.education.map(e => (
      <Reveal key={e.school}><div className="card p-6"><p className="font-mono text-xs text-accent">{e.start} – {e.end} · {e.status}</p>
        <h3 className="mt-2 text-xl font-medium">{e.school}</h3><p className="text-mute">{e.degree}</p>
        <p className="mt-3 flex items-center gap-1 text-sm text-mute"><MapPin className="h-3.5 w-3.5" />{e.location}{e.cgpa && <span className="ml-3 font-mono">CGPA {e.cgpa}</span>}</p></div></Reveal>))}</div>
  </Section>);

export const Skills = ({ d }: P) => (
  <Section id="skills" label="skills" title="Skills">
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{d.skills.map((c, i) => (
      <Reveal key={c.title} delay={i * 0.05}><div className="card h-full p-5"><h3 className="font-mono text-sm uppercase tracking-wider text-accent">{c.title}</h3>
        <ul className="mt-4 flex flex-wrap gap-2">{c.items.map(s => <li key={s.name} className="rounded-lg border border-line px-3 py-1 text-sm" title={s.description}>{s.name}{s.level && <span className="ml-2 text-xs text-mute">{s.level}</span>}</li>)}</ul></div></Reveal>))}</div>
  </Section>);

export const Achievements = ({ d }: P) => (
  <Section id="achievements" label="achievements" title="Hackathons & Presentations">
    <ol className="space-y-5 border-l border-line pl-6">{d.achievements.map(a => (
      <Reveal key={a.title}><li className="card relative p-5"><span className="absolute -left-[31px] top-6 h-2.5 w-2.5 rounded-full bg-accent" />
        <div className="flex flex-wrap items-center gap-2"><span className="tag">{a.type}</span><span className="font-mono text-xs text-mute">{a.date}</span></div>
        <h3 className="mt-2 text-lg font-medium">{a.title}</h3><p className="text-sm text-accent">{a.organization}</p><p className="mt-2 text-mute">{a.description}</p></li></Reveal>))}</ol>
    {d.certifications.length > 0 && <ul className="mt-8 grid gap-3 md:grid-cols-2">{d.certifications.map(c => <li key={c.name} className="card p-4">{c.name} <span className="text-mute">— {c.issuer}</span></li>)}</ul>}
  </Section>);

export const Research = ({ d }: P) => (
  <Section id="research" label="research" title="Research & AI Interests">
    <div className="mb-6 flex flex-wrap gap-2">{d.research.interests.map(i => <span key={i} className="tag !text-sm !px-3 !py-1">{i}</span>)}</div>
    <div className="grid gap-4 md:grid-cols-2">{d.research.items.map(r => <Reveal key={r.title}><div className="card p-5"><p className="font-mono text-xs text-mute">{r.venue} · {r.date}</p><h3 className="mt-1 text-lg font-medium">{r.title}</h3><p className="mt-2 text-mute">{r.description}</p></div></Reveal>)}</div>
  </Section>);

export const Contact = ({ d }: P) => (
  <Section id="contact" label="contact" title={d.contact.heading}>
    <p className="max-w-xl text-mute">{d.contact.subtext}</p>
    <div className="mt-6 flex flex-wrap gap-3">
      <a className="btn btn-primary" href={`mailto:${d.personal.email}`}><Mail className="h-4 w-4" />{d.personal.email}</a>
      {d.socialLinks.filter(s => s.icon !== "mail").map(s => <a key={s.label} className="btn" href={s.url} target="_blank" rel="noreferrer"><SocialIcon type={s.icon} />{s.label}</a>)}
    </div>
    {/* No form: no backend configured. Add a POST /api/contact route later and render a form here. */}
  </Section>);

export const Footer = ({ d }: P) => (
  <footer className="border-t border-line py-8 text-center font-mono text-xs text-mute">
    © {new Date().getFullYear()} {d.personal.name} · <a href="#top" className="hover:text-accent">Back to top ↑</a></footer>);
