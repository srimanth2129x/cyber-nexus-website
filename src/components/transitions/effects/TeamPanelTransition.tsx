"use client";

import { motion } from "framer-motion";
import { SharedTransitionOverlay } from "@/components/transitions/SharedTransitionOverlay";

export function TeamPanelTransition({ isMobile }: { isMobile: boolean }) {
  const panels = isMobile ? [0, 1] : [0, 1, 2];
  const duration = isMobile ? 0.42 : 0.7;

  return (
    <SharedTransitionOverlay kind="team">
      <div
        className="grid h-full w-full"
        style={{
          gridTemplateColumns: `repeat(${panels.length}, minmax(0, 1fr))`,
        }}
      >
        {panels.map((idx) => (
          <motion.div
            key={idx}
            initial={{ y: "0%" }}
            animate={{ y: idx % 2 === 0 ? "-100%" : "100%" }}
            transition={{
              duration,
              delay: idx * 0.06,
              ease: [0.65, 0, 0.35, 1],
            }}
            className={
              idx === 1
                ? "relative h-full w-full border-x border-accent-ink/35 bg-bg-secondary"
                : "relative h-full w-full bg-bg-primary"
            }
          >
            <div className="absolute inset-x-0 top-1/2 h-px bg-accent-ink/25" />
          </motion.div>
        ))}
      </div>
    </SharedTransitionOverlay>
  );
}
