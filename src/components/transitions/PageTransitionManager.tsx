"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  resolveTransition,
  type TransitionKind,
} from "@/components/transitions/registry";
import { HomeOrbitalTransition } from "@/components/transitions/effects/HomeOrbitalTransition";
import { TeamPanelTransition } from "@/components/transitions/effects/TeamPanelTransition";
import { DomainsGridTransition } from "@/components/transitions/effects/DomainsGridTransition";
import { EventsDepthTransition } from "@/components/transitions/effects/EventsDepthTransition";
import { AchievementsTimelineTransition } from "@/components/transitions/effects/AchievementsTimelineTransition";

const emptySubscribe = () => () => {};

export function PageTransitionManager({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [lastPath, setLastPath] = React.useState(pathname);
  const [cycleId, setCycleId] = React.useState(1);
  const [isSettled, setIsSettled] = React.useState(false);

  if (pathname !== lastPath) {
    setLastPath(pathname);
    setCycleId((prev) => prev + 1);
    setIsSettled(false);
  }

  const config =
    mounted && !prefersReducedMotion ? resolveTransition(pathname) : null;

  React.useEffect(() => {
    if (!config) return;
    const isMobileViewport = window.matchMedia("(max-width: 767px)").matches;
    const duration = isMobileViewport
      ? config.mobileDurationMs
      : config.durationMs;

    const timer = window.setTimeout(() => {
      setIsSettled(true);
    }, duration);

    return () => {
      window.clearTimeout(timer);
    };
  }, [config, cycleId]);

  const activeKind: TransitionKind =
    config && !isSettled ? config.kind : "none";

  return (
    <div
      data-testid="page-transition-manager"
      data-active-transition={activeKind}
      data-route={pathname}
    >
      {activeKind !== "none" && (
        <React.Fragment key={cycleId}>
          {activeKind === "home" && <HomeOrbitalTransition isMobile={false} />}
          {activeKind === "team" && <TeamPanelTransition isMobile={false} />}
          {activeKind === "domains" && (
            <DomainsGridTransition isMobile={false} />
          )}
          {activeKind === "events" && <EventsDepthTransition isMobile={false} />}
          {activeKind === "achievements" && (
            <AchievementsTimelineTransition isMobile={false} />
          )}
        </React.Fragment>
      )}

      {activeKind === "events" ? (
        <motion.div
          key={`events-depth-${cycleId}`}
          initial={{ opacity: 0.78, scale: 0.965 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {children}
        </motion.div>
      ) : (
        children
      )}
    </div>
  );
}
