import type { Metadata } from "next";
import { getTeamMembers } from "@/lib/content";
import type { TeamMember } from "@/lib/schemas/content";
import { PageHeader } from "@/components/layout/PageHeader";
import { TeamHorizontalCarousel } from "@/components/team/TeamHorizontalCarousel";

const PREVIEW_CARDS: TeamMember[] = [
  {
    id: "preview-1",
    name: "Card 01",
    designation: "Role Placeholder",
    department: "Cyber Nexus",
    tier: "core",
    bio: "Hover or focus this card to preview the role and description popout window.",
    interests: ["Portrait Slot"],
  },
  {
    id: "preview-2",
    name: "Card 02",
    designation: "Role Placeholder",
    department: "Cyber Nexus",
    tier: "core",
    bio: "Hover or focus this card to preview the role and description popout window.",
    interests: ["Portrait Slot"],
  },
  {
    id: "preview-3",
    name: "Card 03",
    designation: "Role Placeholder",
    department: "Cyber Nexus",
    tier: "core",
    bio: "Hover or focus this card to preview the role and description popout window.",
    interests: ["Portrait Slot"],
  },
  {
    id: "preview-4",
    name: "Card 04",
    designation: "Role Placeholder",
    department: "Cyber Nexus",
    tier: "core",
    bio: "Hover or focus this card to preview the role and description popout window.",
    interests: ["Portrait Slot"],
  },
  {
    id: "preview-5",
    name: "Card 05",
    designation: "Role Placeholder",
    department: "Cyber Nexus",
    tier: "core",
    bio: "Hover or focus this card to preview the role and description popout window.",
    interests: ["Portrait Slot"],
  },
];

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
            <div className="space-y-10">
              <div className="mx-auto max-w-2xl text-center">
                <p className="font-mono text-xs uppercase tracking-wider text-accent-ink">
                  ABOUT US
                </p>
                <h2 className="mt-2 text-2xl font-bold text-text-primary sm:text-3xl">
                  The people behind Cyber Nexus
                </h2>
                <p className="mt-3 text-base leading-relaxed text-text-secondary">
                  Cyber Nexus is Woxsen University&apos;s student-led
                  cybersecurity community. Our officers, division leads, and
                  contributors collaborate across workshops, hands-on security
                  research, and CTF competitions.
                </p>
              </div>

              <TeamHorizontalCarousel
                members={PREVIEW_CARDS}
                label="Team carousel layout preview"
              />
            </div>
          )}
        </div>
      </section>
    </>
  );
}
