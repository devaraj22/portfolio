"use client";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import type { PortfolioData } from "@/types/portfolio";
const links = [["about","About"],["projects","Works"],["journey","Experience"],["skills","Stack"],["achievements","Awards"],["faq","FAQ"]];
export function Navbar({ d }: { d: PortfolioData }) {
  const [open, setOpen] = useState(false);
  return (<header onKeyDown={e => e.key === "Escape" && setOpen(false)} className="sticky top-3 z-40 mx-auto w-[calc(100%-1.5rem)] max-w-7xl rounded-full border border-line bg-bg/90 shadow-sm backdrop-blur">
    <nav aria-label="Primary" className="mx-auto flex h-[52px] items-center justify-between px-4 md:px-6">
      <a href="#top" aria-label={`${d.personal.name} — Home`} className="group flex items-center rounded-full focus-visible:outline-offset-4">
        <Image
          src="/images/devaraj-avatar.jpg"
          alt={d.personal.name}
          width={36}
          height={36}
          priority
          className="h-9 w-9 rounded-full border border-line bg-white object-cover object-top ring-2 ring-black/10 transition-all duration-200 group-hover:scale-105 group-hover:ring-accent"
        />
      </a>
      <ul className="hidden gap-7 font-mono text-[10px] uppercase tracking-[.15em] text-mute lg:flex">{links.map(([id, l]) => <li key={id}><a className="hover:text-fg" href={`#${id}`}>{l}</a></li>)}</ul>
      <div className="flex items-center gap-2">
        <a href="#contact" className="btn hidden !bg-black !px-5 !py-2 !text-[10px] !text-white lg:inline-flex">Contact</a>
        <button type="button" className="btn !p-2 lg:hidden" aria-expanded={open} aria-controls="mnav" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}</button>
      </div>
    </nav>
    {open && <ul id="mnav" className="border-t border-line px-5 py-3 lg:hidden">{links.map(([id, l]) => <li key={id}><a onClick={() => setOpen(false)} className="block py-2" href={`#${id}`}>{l}</a></li>)}<li><a onClick={() => setOpen(false)} className="block py-2 font-semibold text-accent" href="#contact">Contact</a></li></ul>}
  </header>);
}
