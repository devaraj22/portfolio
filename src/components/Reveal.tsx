"use client";
import { motion } from "framer-motion";
export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 34, filter: "blur(7px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true, amount: .18 }} transition={{ duration: .72, delay, ease: [0.16, 1, .3, 1] }}>{children}</motion.div>;
}
export function Section({ id, label, title, children }: { id: string; label: string; title: string; children: React.ReactNode }) {
  return (<section id={id} className="mx-auto max-w-7xl scroll-mt-20 px-6 py-20 md:px-10 md:py-28">
    <Reveal><p className="font-mono text-[10px] uppercase tracking-[.3em] text-accent">— {label}</p><h2 className="mt-3 text-4xl font-medium tracking-tighter md:text-6xl">{title}</h2></Reveal>
    <div className="mt-10">{children}</div></section>);
}
