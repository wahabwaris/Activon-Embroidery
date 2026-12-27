"use client";

import { motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Module-level so the very first page load is never covered – only later navigations.
let visited = false;

/** Framer Motion page transition: a black curtain with a stitched gold hem lifts off the new page. */
export default function PageCurtain() {
  const reduce = useReducedMotion();
  const pathname = usePathname();
  const [show, setShow] = useState(visited);

  useEffect(() => {
    visited = true;
  }, []);

  if (!show || reduce || pathname?.startsWith("/admin")) return null;
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[45] bg-ink print:hidden"
      initial={{ y: "0%" }}
      animate={{ y: "-101%" }}
      transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => setShow(false)}
    >
      <div className="stitch-line absolute inset-x-0 bottom-0 h-[2px]" />
    </motion.div>
  );
}
