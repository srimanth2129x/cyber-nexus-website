export type TransitionKind =
  | "home"
  | "team"
  | "domains"
  | "events"
  | "achievements"
  | "none";

export interface TransitionConfig {
  kind: Exclude<TransitionKind, "none">;
  durationMs: number;
  mobileDurationMs: number;
}

/**
 * Approved route-to-transition registry.
 * Unapproved routes (/about, /projects, /join, /contact, etc.) intentionally
 * resolve to "none" and receive no custom transition.
 */
const TRANSITION_REGISTRY: Record<string, TransitionConfig> = {
  "/": {
    kind: "home",
    durationMs: 950,
    mobileDurationMs: 550,
  },
  "/team": {
    kind: "team",
    durationMs: 700,
    mobileDurationMs: 420,
  },
  "/domains": {
    kind: "domains",
    durationMs: 880,
    mobileDurationMs: 520,
  },
  "/events": {
    kind: "events",
    durationMs: 620,
    mobileDurationMs: 380,
  },
  "/achievements": {
    kind: "achievements",
    durationMs: 850,
    mobileDurationMs: 480,
  },
};

export function resolveTransition(pathname: string): TransitionConfig | null {
  const normalized = pathname !== "/" && pathname.endsWith("/")
    ? pathname.slice(0, -1)
    : pathname;
  return TRANSITION_REGISTRY[normalized] ?? null;
}
