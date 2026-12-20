"use client";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
export function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null); const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion(); const [v, setV] = useState(0);
  useEffect(() => { if (!inView) return; if (reduce) { setV(to); return; } const c = animate(0, to, { duration: 1.2, onUpdate: x => setV(Math.round(x)) }); return () => c.stop(); }, [inView, to, reduce]);
  return <span ref={ref}>{v}</span>;
}
