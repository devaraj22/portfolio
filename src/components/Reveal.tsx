"use client";
import { motion } from "framer-motion";
export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 1, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
export function Section({ id, label, title, children }: { id: string; label: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-7xl scroll-mt-20 px-6 py-12 md:px-10 md:py-16">
      <Reveal>
        <p className="font-mono text-[10px] uppercase tracking-[.3em] text-accent">— {label}</p>
        <h2 className="mt-2.5 text-4xl font-medium tracking-tighter md:text-5xl">{title}</h2>
      </Reveal>
      <div className="mt-7">{children}</div>
    </section>
  );
}
