import type { Metadata } from "next";
import Link from "next/link";
import { getDomains } from "@/lib/content";
import { PageHeader } from "@/components/layout/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Technical Domains",
  description:
    "Core technical domains explored by Cyber Nexus: Cybersecurity, Blockchain, Internet of Things, and Research & Engineering.",
};

export default function DomainsPage() {
  const domains = getDomains();

  return (
    <>
      <PageHeader
        eyebrow="TECHNICAL DOMAINS"
        title="Core areas of study, experimentation, and engineering."
        description="Each domain combines foundational briefings, hands-on lab sessions, and collaborative project tracks."
        breadcrumbs={[{ label: "Domains" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {domains.map((domain) => (
              <article
                key={domain.slug}
                className="flex flex-col justify-between rounded-2xl border border-border-emphasis bg-bg-secondary p-8"
              >
                <div>
                  <Badge variant="accent">{domain.code}</Badge>
                  <h2 className="mt-4 text-2xl font-bold text-text-primary">
                    {domain.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    {domain.summary}
                  </p>
                  <div className="mt-6">
                    <p className="font-mono text-xs uppercase tracking-wider text-text-secondary">
                      Focus Areas
                    </p>
                    <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {domain.focusAreas.map((area) => (
                        <li
                          key={area}
                          className="rounded-lg border border-border-subtle bg-bg-elevated/60 px-3 py-2 font-mono text-xs text-text-primary"
                        >
                          {area}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Button asChild variant="primary">
              <Link href="/projects">Explore Labs &amp; Projects</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/events">View Workshops &amp; Events</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
