"use client";

import { motion } from "framer-motion";
import { SharedTransitionOverlay } from "@/components/transitions/SharedTransitionOverlay";

export function DomainsGridTransition({ isMobile }: { isMobile: boolean }) {
  const cols = isMobile ? 3 : 4;
  const cells = Array.from({ length: cols * cols }, (_, i) => i);
  const duration = isMobile ? 0.36 : 0.56;

  return (
    <SharedTransitionOverlay kind="domains">
      <div
        className="grid h-full w-full gap-px bg-border-subtle/50"
        style={{
          gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${cols}, minmax(0, 1fr))`,
        }}
      >
        {cells.map((cell) => {
          const row = Math.floor(cell / cols);
          const col = cell % cols;
          const delay = (row + col) * 0.035;
          const isAccentCell = (row + col) % 3 === 0;

          return (
            <motion.div
              key={cell}
              initial={{ opacity: 0.96, scale: 1 }}
              animate={{
                opacity: [0.96, isAccentCell ? 0.88 : 0.92, 0],
                scale: [1, 0.985, 0.94],
              }}
              transition={{
                duration,
                delay,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={
                isAccentCell
                  ? "border border-accent-ink/30 bg-bg-elevated"
                  : "bg-bg-secondary"
              }
            />
          );
        })}
      </div>
    </SharedTransitionOverlay>
  );
}
