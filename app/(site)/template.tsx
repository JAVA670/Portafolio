"use client";

import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useLenis } from "lenis/react";

/**
 * Re-mounts on every navigation: each page fades in and starts at the top.
 * Opacity only — a transform here would become the containing block for
 * the fixed overlays inside pages (preloader, lightbox, film theater).
 */
export default function SiteTemplate({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();
  const lenis = useLenis();

  useEffect(() => {
    if (window.location.hash) return;
    lenis?.scrollTo(0, { immediate: true, force: true });
  }, [lenis]);

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: "linear" }}
    >
      {children}
    </motion.div>
  );
}
