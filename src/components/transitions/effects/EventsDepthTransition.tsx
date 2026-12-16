"use client";

import { motion } from "framer-motion";
import { SharedTransitionOverlay } from "@/components/transitions/SharedTransitionOverlay";

export function EventsDepthTransition({ isMobile }: { isMobile: boolean }) {
  const duration = isMobile ? 0.38 : 0.62;

  return (
    <SharedTransitionOverlay kind="events">
      <motion.div
        initial={{ opacity: 0.55, scale: 1.04 }}
        animate={{ opacity: 0, scale: 0.98 }}
        transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
        style={{ perspective: 1100 }}
        className="flex h-full w-full items-center justify-center bg-bg-primary"
      >
        <div className="h-[82%] w-[88%] max-w-[1240px] rounded-2xl border border-accent-ink/25" />
      </motion.div>
    </SharedTransitionOverlay>
  );
}
