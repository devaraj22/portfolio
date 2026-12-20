"use client";
import { useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";
export function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  return (
    <span
      ref={ref}
      className={inView && !reduce ? "inline-block transition-transform duration-500" : "inline-block"}
    >
      {to}
    </span>
  );
}
