"use client";

import * as React from "react";
import { ThemeProvider } from "next-themes";
import { MotionConfig } from "framer-motion";
import { PageTransitionManager } from "@/components/transitions/PageTransitionManager";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange
    >
      <MotionConfig reducedMotion="user">
        <PageTransitionManager>{children}</PageTransitionManager>
      </MotionConfig>
    </ThemeProvider>
  );
}
