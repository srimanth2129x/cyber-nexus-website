import type { Metadata } from "next";
import { Users } from "lucide-react";
import { getTeamMembers } from "@/lib/content";
import { PageHeader } from "@/components/layout/PageHeader";
import { TeamHorizontalCarousel } from "@/components/team/TeamHorizontalCarousel";

export const metadata: Metadata = {
  title: "Team",
  description:
    "Approved leadership and team contributors of Cyber Nexus at Woxsen University.",
};

export default function TeamPage() {
  const members = getTeamMembers();
  const core = members.filter((m) => m.tier === "core");
  const wider = members.filter((m) => m.tier === "team");

  return (
    <>
      <PageHeader
        eyebrow="MEET THE TEAM"
        title="Leadership & technical divisions."
        description="Cyber Nexus is led by student officers and technical leads committed to transparent governance and peer mentorship."
        breadcrumbs={[{ label: "Team" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          {members.length > 0 ? (
            <div className="space-y-16">
              {core.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-text-primary">
                    Core Leadership
                  </h2>
                  <div className="mt-6">
                    <TeamHorizontalCarousel
                      members={core}
                      label="Core leadership directory"
                    />
                  </div>
                </div>
              )}
              {wider.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-text-primary">
                    Wider Team &amp; Division Leads
                  </h2>
                  <div className="mt-6">
                    <TeamHorizontalCarousel
                      members={wider}
                      label="Wider team directory"
                    />
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-border-emphasis bg-bg-secondary p-8 sm:p-10">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-emphasis bg-bg-elevated text-accent-ink">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-accent-ink">
                    PENDING APPROVAL
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-text-primary">
                    Public roster awaiting leadership confirmation
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-secondary">
                    Individual profiles, designations, photographs, and social
                    links are published only after role verification and member
                    consent are recorded by club leadership.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
