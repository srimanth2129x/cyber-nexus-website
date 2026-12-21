"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Architectural PCB circuit traces and terminal bits originating from the upper
 * navigation dock and fading out smoothly down the viewport.
 */
export function CircuitBackdrop() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[460px] overflow-hidden select-none"
      style={{
        maskImage:
          "linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.6) 55%, rgba(0,0,0,0) 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.6) 55%, rgba(0,0,0,0) 100%)",
      }}
    >
      <svg
        viewBox="0 0 1440 460"
        fill="none"
        preserveAspectRatio="xMidYMin slice"
        className="h-full w-full"
      >
        {/* Left-side dock circuit bus */}
        <g
          stroke="var(--border-emphasis)"
          strokeWidth="1"
          strokeOpacity="0.45"
        >
          <path d="M 110 0 L 110 92 L 154 136 L 154 248" />
          <path d="M 142 0 L 142 74 L 196 128 L 196 296 L 244 344" />
          <path d="M 220 0 L 220 56 L 266 102 L 266 198" />
          <path d="M 72 0 L 72 134 L 104 166 L 104 310" />
          <path d="M 310 0 L 310 42 L 348 80 L 348 152" />
        </g>

        {/* Right-side dock circuit bus */}
        <g
          stroke="var(--border-emphasis)"
          strokeWidth="1"
          strokeOpacity="0.45"
        >
          <path d="M 1330 0 L 1330 92 L 1286 136 L 1286 248" />
          <path d="M 1298 0 L 1298 74 L 1244 128 L 1244 296 L 1196 344" />
          <path d="M 1220 0 L 1220 56 L 1174 102 L 1174 198" />
          <path d="M 1368 0 L 1368 134 L 1336 166 L 1336 310" />
          <path d="M 1130 0 L 1130 42 L 1092 80 L 1092 152" />
        </g>

        {/* Subtle accent circuit traces */}
        <g
          stroke="var(--accent-ink)"
          strokeWidth="1.15"
          strokeOpacity="0.28"
        >
          <path d="M 142 0 L 142 74 L 196 128 L 196 220" />
          <path d="M 1298 0 L 1298 74 L 1244 128 L 1244 220" />
        </g>

        {/* Terminal pads / circuit bits */}
        <g fill="var(--bg-primary)" stroke="var(--accent-ink)" strokeWidth="1.25">
          <circle cx="154" cy="248" r="3" opacity="0.55" />
          <circle cx="244" cy="344" r="3" opacity="0.45" />
          <circle cx="266" cy="198" r="2.5" opacity="0.55" />
          <circle cx="104" cy="310" r="2.5" opacity="0.4" />
          <circle cx="348" cy="152" r="2.5" opacity="0.5" />

          <circle cx="1286" cy="248" r="3" opacity="0.55" />
          <circle cx="1196" cy="344" r="3" opacity="0.45" />
          <circle cx="1174" cy="198" r="2.5" opacity="0.55" />
          <circle cx="1336" cy="310" r="2.5" opacity="0.4" />
          <circle cx="1092" cy="152" r="2.5" opacity="0.5" />
        </g>

        {/* Small square IC pins along dock edge */}
        <g fill="var(--accent-ink)" fillOpacity="0.35">
          <rect x="108" y="48" width="4" height="4" rx="1" />
          <rect x="218" y="34" width="4" height="4" rx="1" />
          <rect x="1328" y="48" width="4" height="4" rx="1" />
          <rect x="1218" y="34" width="4" height="4" rx="1" />
        </g>

        {/* Slow travelling data bits along primary traces when motion is allowed */}
        {!prefersReducedMotion && (
          <>
            <motion.circle
              r="2.4"
              fill="var(--accent-ink)"
              initial={{ opacity: 0 }}
              animate={{
                cx: [142, 142, 196, 196],
                cy: [0, 74, 128, 220],
                opacity: [0, 0.85, 0.85, 0],
              }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                repeatDelay: 2.5,
                ease: "easeInOut",
              }}
            />
            <motion.circle
              r="2.4"
              fill="var(--accent-ink)"
              initial={{ opacity: 0 }}
              animate={{
                cx: [1298, 1298, 1244, 1244],
                cy: [0, 74, 128, 220],
                opacity: [0, 0.85, 0.85, 0],
              }}
              transition={{
                duration: 4.5,
                delay: 2.2,
                repeat: Infinity,
                repeatDelay: 2.5,
                ease: "easeInOut",
              }}
            />
          </>
        )}
      </svg>
    </div>
  );
}
