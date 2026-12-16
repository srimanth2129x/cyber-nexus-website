import Link from "next/link";
import { ArrowUpRight, ExternalLink, GitBranch } from "lucide-react";
import type { ProjectItem } from "@/lib/schemas/content";
import { Badge } from "@/components/ui/badge";

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-border-emphasis bg-bg-secondary p-6 transition-colors hover:border-accent-ink">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="accent">{project.domain}</Badge>
          <span className="font-mono text-xs text-text-secondary">
            {project.status}
          </span>
        </div>

        <h3 className="mt-4 text-xl font-bold text-text-primary">
          <Link
            href={`/projects/${project.slug}`}
            className="hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-accent-ink"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded border border-border-subtle bg-bg-elevated px-2 py-0.5 font-mono text-[11px] text-text-secondary"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4 text-xs">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1 font-mono uppercase tracking-wider text-accent-ink hover:text-text-primary"
        >
          Case Study
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
        <div className="flex items-center gap-3">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} repository`}
              className="text-text-secondary hover:text-accent-ink"
            >
              <GitBranch className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live demo`}
              className="text-text-secondary hover:text-accent-ink"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
