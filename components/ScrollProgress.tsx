"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/** Minimal 2px architectural terracotta reading-progress hairline */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[65] h-[2px] origin-left bg-terracotta rtl:origin-right"
    />
  );
}
