"use client";

import { motion } from "framer-motion";
import { SharedTransitionOverlay } from "@/components/transitions/SharedTransitionOverlay";

export function DomainsGridTransition({ isMobile }: { isMobile: boolean }) {
  const cols = isMobile ? 3 : 4;
  const cells = Array.from({ length: cols * cols }, (_, i) => i);
  const duration = isMobile ? 0.42 : 0.68;

  return (
    <SharedTransitionOverlay kind="domains">
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{
          duration: duration + 0.16,
          delay: 0.08,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="grid h-full w-full gap-px bg-border-subtle/35"
        style={{
          gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${cols}, minmax(0, 1fr))`,
        }}
      >
        {cells.map((cell) => {
          const row = Math.floor(cell / cols);
          const col = cell % cols;
          const delay = (row + col) * 0.028;
          const isAccentCell = (row + col) % 3 === 0;

          return (
            <motion.div
              key={cell}
              initial={{ opacity: 0.94 }}
              animate={{ opacity: [0.94, isAccentCell ? 0.72 : 0.85, 0] }}
              transition={{
                duration,
                delay,
                times: [0, 0.4, 1],
                ease: [0.22, 1, 0.36, 1],
              }}
              className={
                isAccentCell
                  ? "border border-accent-ink/25 bg-bg-elevated"
                  : "bg-bg-secondary"
              }
            />
          );
        })}
      </motion.div>
    </SharedTransitionOverlay>
  );
}
