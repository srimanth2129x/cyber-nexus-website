"use client";

import { motion } from "framer-motion";
import { SharedTransitionOverlay } from "@/components/transitions/SharedTransitionOverlay";

export function AchievementsTimelineTransition({
  isMobile,
}: {
  isMobile: boolean;
}) {
  const milestones = isMobile ? [0, 1, 2] : [0, 1, 2, 3];
  const total = isMobile ? 0.48 : 0.85;

  return (
    <SharedTransitionOverlay kind="achievements">
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: [1, 1, 0] }}
        transition={{
          duration: total,
          times: [0, 0.74, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
        className="flex h-full w-full items-center justify-center bg-bg-primary px-8"
      >
        <div className="relative w-full max-w-3xl">
          {/* Thin Electric Lime timeline drawing across viewport */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: total * 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "left center" }}
            className="h-px w-full bg-accent-primary"
          />

          {/* Sequential milestone nodes & connecting stems */}
          <div className="relative -mt-[5px] flex justify-between">
            {milestones.map((idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.2,
                  delay: idx * (isMobile ? 0.06 : 0.09),
                  ease: "easeOut",
                }}
                className="flex flex-col items-center"
              >
                <span className="h-2.5 w-2.5 rounded-full border border-accent-ink bg-accent-primary" />
                <span className="mt-2 h-5 w-px bg-border-emphasis" />
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </SharedTransitionOverlay>
  );
}
