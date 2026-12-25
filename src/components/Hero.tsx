"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Download, Mail, MapPin } from "lucide-react";
import type { PortfolioData } from "@/types/portfolio";
import { SocialIcon } from "./SocialIcon";

export function Hero({ d }: { d: PortfolioData }) {
  const [i, setI] = useState(0);
  const phrases = d.hero.rotatingPhrases;
  useEffect(() => {
    if (phrases.length < 2) return;
    const timer = setInterval(() => setI((x) => (x + 1) % phrases.length), 2200);
    return () => clearInterval(timer);
  }, [phrases.length]);
  const education = d.education[0];

  return (
    <section className="relative overflow-hidden">
      <div className="grid-bg absolute inset-0 opacity-80" aria-hidden />
      <div className="relative mx-auto flex max-w-7xl flex-col justify-center px-6 pb-8 pt-8 md:px-10 md:pb-10 md:pt-10">
        <motion.div
          initial={{ opacity: 1, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="grid items-center gap-8 lg:grid-cols-[1.22fr_0.78fr] lg:gap-10">
            <div className="lg:self-center lg:pb-8">
              <p className="font-mono text-[10px] uppercase tracking-[.3em] text-accent">
                {d.hero.eyebrow} · India
              </p>
              <h1 className="mt-5 whitespace-nowrap text-[13.5vw] font-medium leading-[.92] tracking-[-.07em] sm:text-[10.5vw] lg:text-[6.2rem] xl:text-[7rem]">
                Devaraj <span className="font-accent tracking-[-.05em]">M</span>
              </h1>
              <div className="mt-8 grid max-w-3xl gap-6 sm:grid-cols-[1.05fr_0.95fr] sm:items-end">
                <p className="text-lg leading-relaxed text-mute md:text-xl">
                  {d.hero.headline}
                </p>
                <div className="sm:pb-0.5">
                  <p className="font-mono text-[10px] uppercase tracking-[.22em] text-mute">
                    Currently exploring
                  </p>
                  <p className="mt-1.5 min-h-[2.25rem] whitespace-nowrap text-xl tracking-tight md:text-[1.6rem]">
                    <span className="text-accent">{phrases[i]}</span>
                    <span className="animate-pulse"> |</span>
                  </p>
                </div>
              </div>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#projects" className="btn btn-primary">
                  Selected work <ArrowDownRight className="h-4 w-4" />
                </a>
                <a href={d.personal.resumeUrl} download className="btn">
                  <Download className="h-4 w-4" /> Resume
                </a>
                <a href="#contact" className="btn">
                  <Mail className="h-4 w-4" /> Let&apos;s talk
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[330px] lg:ml-auto lg:mr-0 lg:max-w-[400px] lg:self-end">
              <div
                className="pointer-events-none absolute -inset-x-6 bottom-6 top-10 -z-10 rounded-full bg-[radial-gradient(circle_at_55%_45%,rgba(255,107,0,0.16),transparent_68%)]"
                aria-hidden
              />
              <Image
                src="/images/devaraj-hero.jpg"
                alt={`${d.personal.name} — AI Engineer portrait`}
                width={1065}
                height={1477}
                priority
                sizes="(min-width: 1024px) 400px, 330px"
                className="block h-auto w-full object-contain object-bottom mix-blend-multiply brightness-[1.03] contrast-[1.04]"
              />
            </div>
          </div>

          <div className="mt-4 grid gap-4 border-t border-line pt-5 font-mono text-[10px] uppercase tracking-[.16em] text-mute md:mt-0 md:grid-cols-[1fr_auto_1fr] md:items-center">
            <span className="flex min-w-0 items-center gap-2">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" /> {d.personal.location}
            </span>
            <div className="flex gap-4 md:justify-self-center">
              {d.socialLinks.map((s) => {
                const isExternal = s.url.startsWith("http");
                return (
                  <a
                    key={s.label}
                    href={s.url}
                    aria-label={s.label}
                    className="hover:text-accent"
                    {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    <SocialIcon type={s.icon} />
                  </a>
                );
              })}
            </div>
            {education && (
              <span className="max-w-full leading-relaxed md:justify-self-end md:text-right">
                {education.degree.replace("B.Tech in ", "B.Tech ")} · {education.status}
              </span>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
