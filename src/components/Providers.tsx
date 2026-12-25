"use client";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
export function Providers({ children }: { children: React.ReactNode }) {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 28, restDelta: 0.001 });
  return (<MotionConfig reducedMotion="user">
    <motion.div aria-hidden="true" style={{ scaleX: progress }} className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-accent" />
    {children}
  </MotionConfig>);
}
