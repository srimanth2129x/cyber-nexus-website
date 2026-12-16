"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/button";
import { CyberNexusMark } from "@/components/layout/CyberNexusMark";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border-subtle bg-bg-primary">
      <div
        className="editorial-grid pointer-events-none absolute inset-0 opacity-45"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1240px] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-ink">
              {siteConfig.institution} · Student Technical Community
            </p>

            <h1 className="mt-5 font-ndot55 text-4xl font-normal tracking-wide text-text-primary sm:text-5xl lg:text-[4rem] lg:leading-[1.08]">
              {siteConfig.tagline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
              {siteConfig.description}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button asChild variant="primary" size="lg">
                <Link href="/about">
                  Explore Cyber Nexus
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/join">Join the Community</Link>
              </Button>
            </div>
          </motion.div>

          <div className="lg:col-span-5">
            <div className="flex flex-col items-center justify-center rounded-2xl border border-border-subtle bg-bg-secondary/80 px-8 py-12">
              <CyberNexusMark animated className="h-40 w-40" />
              <p className="mt-8 text-center font-ndot57 text-sm uppercase tracking-[0.2em] text-text-secondary">
                {siteConfig.motto}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
