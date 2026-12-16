"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getTeamMembers } from "@/lib/content";
import { TeamHorizontalCarousel } from "@/components/team/TeamHorizontalCarousel";
import { cn } from "@/lib/utils";

export function TeamSection() {
  const allMembers = getTeamMembers();
  const coreMembers = allMembers.filter((m) => m.tier === "core");
  const widerMembers = allMembers.filter((m) => m.tier === "team");
  const [activeGroup, setActiveGroup] = React.useState<"core" | "team">("core");

  const visibleMembers = activeGroup === "core" ? coreMembers : widerMembers;

  return (
    <section
      id="team"
      className="border-b border-border-subtle bg-bg-secondary/40 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-text-primary sm:text-4xl">
              Meet the Team
            </h2>
            <p className="mt-3 text-base text-text-secondary">
              Leadership and technical contributors guiding Cyber Nexus.
            </p>
          </div>
          <Link
            href="/team"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-accent-ink underline decoration-border-emphasis underline-offset-4 hover:text-text-primary"
          >
            View full directory
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {allMembers.length > 0 ? (
          <div className="mt-10">
            <div
              role="tablist"
              aria-label="Team groups"
              className="inline-flex rounded-xl border border-border-emphasis bg-bg-secondary p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeGroup === "core"}
                onClick={() => setActiveGroup("core")}
                className={cn(
                  "rounded-lg px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer",
                  activeGroup === "core"
                    ? "bg-accent-primary text-accent-on-primary font-semibold"
                    : "text-text-secondary hover:text-text-primary"
                )}
              >
                Core Leadership ({coreMembers.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeGroup === "team"}
                onClick={() => setActiveGroup("team")}
                className={cn(
                  "rounded-lg px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer",
                  activeGroup === "team"
                    ? "bg-accent-primary text-accent-on-primary font-semibold"
                    : "text-text-secondary hover:text-text-primary"
                )}
              >
                Wider Team ({widerMembers.length})
              </button>
            </div>

            <div className="mt-8">
              <TeamHorizontalCarousel
                key={activeGroup}
                members={visibleMembers}
                label={
                  activeGroup === "core"
                    ? "Core leadership team carousel"
                    : "Wider team carousel"
                }
              />
            </div>
          </div>
        ) : (
          <div className="mt-10 border-l-2 border-border-emphasis pl-5 py-1">
            <h3 className="text-lg font-semibold text-text-primary">
              Approved leadership and member profiles pending publication
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-secondary">
              Member names, designations, photographs, and social links are
              published only after role verification and explicit member
              consent.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
