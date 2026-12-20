"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Download, Mail, MapPin } from "lucide-react";
import type { PortfolioData } from "@/types/portfolio";
import { SocialIcon } from "./SocialIcon";
export function Hero({ d }: { d: PortfolioData }) {
  const [i, setI] = useState(0); const phrases = d.hero.rotatingPhrases;
  useEffect(() => { if (phrases.length < 2) return; const timer = setInterval(() => setI(x => (x + 1) % phrases.length), 2200); return () => clearInterval(timer); }, [phrases.length]);
  const education = d.education[0];
  return <section className="relative min-h-[calc(100vh-1rem)] overflow-hidden"><div className="grid-bg absolute inset-0 opacity-80" aria-hidden />
    <div className="relative mx-auto flex min-h-[calc(100vh-1rem)] max-w-7xl flex-col justify-center px-6 pb-16 pt-28 md:px-10"><motion.div initial={{ opacity: 1, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, ease: [0.16, 1, .3, 1] }}>
        <p className="font-mono text-[10px] uppercase tracking-[.3em] text-accent">{d.hero.eyebrow} · India</p><h1 className="mt-5 whitespace-nowrap text-[13.5vw] font-medium leading-[.9] tracking-[-.075em] sm:text-[11.5vw] md:text-[9vw]">Devaraj <span className="font-accent tracking-[-.06em]">M</span></h1>
      <div className="mt-12 grid max-w-5xl gap-8 md:grid-cols-[1fr_1.15fr] md:items-end"><p className="text-lg leading-relaxed text-mute md:text-xl">{d.hero.headline}</p><div><p className="font-mono text-[10px] uppercase tracking-[.22em] text-mute">Currently exploring</p><p className="mt-2 text-2xl tracking-tight md:text-3xl"><span className="text-accent">{phrases[i]}</span><span className="animate-pulse"> |</span></p></div></div>
      <div className="mt-10 flex flex-wrap gap-3"><a href="#projects" className="btn btn-primary">Selected work <ArrowDownRight className="h-4 w-4" /></a><a href={d.personal.resumeUrl} download className="btn"><Download className="h-4 w-4" /> Resume</a><a href="#contact" className="btn"><Mail className="h-4 w-4" /> Let&apos;s talk</a></div>
      <div className="mt-12 grid gap-4 border-t border-line pt-5 font-mono text-[10px] uppercase tracking-[.16em] text-mute md:grid-cols-[1fr_auto_1fr] md:items-center"><span className="flex min-w-0 items-center gap-2"><MapPin className="h-3.5 w-3.5 shrink-0 text-accent" /> {d.personal.location}</span><div className="flex gap-4 md:justify-self-center">{d.socialLinks.map(s => <a key={s.label} href={s.url} aria-label={s.label} className="hover:text-accent" target="_blank" rel="noopener noreferrer"><SocialIcon type={s.icon} /></a>)}</div>{education && <span className="max-w-full leading-relaxed md:justify-self-end md:text-right">{education.degree.replace("B.Tech in ", "B.Tech ")} · {education.status}</span>}</div>
    </motion.div></div></section>;
}
