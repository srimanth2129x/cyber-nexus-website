import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/content/site";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
  description: `Mission, vision, and operating principles of ${siteConfig.name} at ${siteConfig.institution}.`,
};

const principles = [
  {
    title: "Clarity Over Decoration",
    description:
      "We prioritize structured engineering, factual documentation, and accessible learning over hype.",
  },
  {
    title: "Trust By Design",
    description:
      "Only verified achievements, confirmed dates, consented member profiles, and approved links are published.",
  },
  {
    title: "Responsible Security",
    description:
      "All practical exercises, labs, and CTF training follow authorized, ethical, and defensive-first boundaries.",
  },
  {
    title: "Open Collaboration",
    description:
      "Students across disciplines work together on peer-reviewed prototypes, workshops, and research notes.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="ABOUT CYBER NEXUS"
        title="Building a disciplined technical community at Woxsen University."
        description={siteConfig.description}
        breadcrumbs={[{ label: "About" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <h2 className="text-2xl font-bold text-text-primary sm:text-3xl">
                Mission &amp; Purpose
              </h2>
              <p className="text-base leading-relaxed text-text-secondary">
                Cyber Nexus exists to cultivate practical cybersecurity and
                systems-engineering capability among students at{" "}
                {siteConfig.institution}. Rather than treating security as an
                isolated topic, we connect networking, software engineering,
                cryptography, blockchain, and embedded IoT into a cohesive
                learning path.
              </p>
              <p className="text-base leading-relaxed text-text-secondary">
                Through structured workshops, collaborative labs, and CTF
                competitions, members progress from foundational exploration to
                producing verifiable technical work.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-6">
              {principles.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-border-emphasis bg-bg-secondary p-6"
                >
                  <h3 className="text-lg font-bold text-text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 flex flex-wrap gap-4 border-t border-border-subtle pt-10">
            <Button asChild variant="primary">
              <Link href="/domains">Explore Technical Domains</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/join">View Membership Process</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
