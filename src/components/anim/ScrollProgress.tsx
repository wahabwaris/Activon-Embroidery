"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Gold thread along the top edge that grows as the page is read. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  return <motion.div aria-hidden style={{ scaleX }} className="pointer-events-none fixed inset-x-0 top-0 z-[55] h-[3px] origin-left bg-gradient-to-r from-brand-600 to-brand-400 print:hidden" />;
}
