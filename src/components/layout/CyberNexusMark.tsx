"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CyberNexusMarkProps {
  className?: string;
  animated?: boolean;
}

export function CyberNexusMark({
  className,
  animated = false,
}: CyberNexusMarkProps) {
  if (!animated) {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn("h-8 w-8", className)}
        aria-hidden="true"
      >
        <path
          d="M32 4L56 18V46L32 60L8 46V18L32 4Z"
          stroke="currentColor"
          strokeWidth="2.5"
          className="text-border-emphasis"
        />
        <path
          d="M32 13L48 22.5V41.5L32 51L16 41.5V22.5L32 13Z"
          stroke="currentColor"
          strokeWidth="2.2"
          className="text-accent-ink"
        />
        <path
          d="M24 26L32 21L40 26M24 38L32 43L40 38M32 21V43"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-text-primary"
        />
        <circle cx="32" cy="32" r="3.5" className="fill-accent-ink" />
      </svg>
    );
  }

  return (
    <motion.svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-28 w-28 sm:h-36 sm:w-36", className)}
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.path
        d="M60 8L105 34V86L60 112L15 86V34L60 8Z"
        stroke="currentColor"
        strokeWidth="2"
        className="text-border-emphasis"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
      <motion.path
        d="M60 22L92 40.5V79.5L60 98L28 79.5V40.5L60 22Z"
        stroke="currentColor"
        strokeWidth="2.2"
        className="text-accent-ink"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.75, delay: 0.15, ease: "easeOut" }}
      />
      <path
        d="M42 48L60 37L78 48M42 72L60 83L78 72M60 37V83M42 48L78 72M78 48L42 72"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-text-primary/80"
      />
      <circle cx="60" cy="37" r="3" className="fill-accent-ink" />
      <circle cx="60" cy="83" r="3" className="fill-accent-ink" />
      <circle cx="42" cy="48" r="2.5" className="fill-text-primary" />
      <circle cx="78" cy="48" r="2.5" className="fill-text-primary" />
      <circle cx="42" cy="72" r="2.5" className="fill-text-primary" />
      <circle cx="78" cy="72" r="2.5" className="fill-text-primary" />
      <circle cx="60" cy="60" r="6" className="fill-accent-primary" />
    </motion.svg>
  );
}
