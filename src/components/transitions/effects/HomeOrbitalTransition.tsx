"use client";

import { motion } from "framer-motion";
import { CyberNexusMark } from "@/components/layout/CyberNexusMark";
import { SharedTransitionOverlay } from "@/components/transitions/SharedTransitionOverlay";

export function HomeOrbitalTransition({ isMobile }: { isMobile: boolean }) {
  const total = isMobile ? 0.55 : 0.95;

  return (
    <SharedTransitionOverlay kind="home">
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: [1, 1, 0] }}
        transition={{
          duration: total,
          times: [0, 0.72, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ perspective: 1000 }}
        className="relative flex h-full w-full items-center justify-center bg-bg-primary"
      >
        {/* Subtle institutional radial depth */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, color-mix(in srgb, var(--accent-primary) 10%, transparent) 0%, transparent 55%)",
          }}
        />

        {/* Outer orbital ring expanding outward */}
        <motion.div
          initial={{ scale: 0.6, opacity: 0, rotate: -25 }}
          animate={{ scale: [0.6, 1, 2.4], opacity: [0, 0.85, 0], rotate: 45 }}
          transition={{ duration: total, ease: [0.22, 1, 0.36, 1] }}
          className="absolute h-56 w-56 rounded-full border border-accent-ink/40 sm:h-72 sm:w-72"
        />

        {/* Inner tilted orbital ring */}
        {!isMobile && (
          <motion.div
            initial={{ scale: 0.7, opacity: 0, rotateX: 58, rotateZ: 0 }}
            animate={{
              scale: [0.7, 1.05, 1.9],
              opacity: [0, 0.7, 0],
              rotateX: 58,
              rotateZ: -70,
            }}
            transition={{ duration: total, ease: [0.22, 1, 0.36, 1] }}
            className="absolute h-44 w-44 rounded-full border border-border-emphasis sm:h-56 sm:w-56"
          />
        )}

        {/* Actual Cyber Nexus Emblem at center */}
        <motion.div
          initial={{ scale: 0.82, opacity: 0 }}
          animate={{ scale: [0.82, 1.04, 1.12], opacity: [0, 1, 0] }}
          transition={{
            duration: total,
            times: [0, 0.45, 1],
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative flex flex-col items-center"
        >
          <CyberNexusMark className="h-24 w-24 sm:h-32 sm:w-32" />
        </motion.div>
      </motion.div>
    </SharedTransitionOverlay>
  );
}
