import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { statusLabel } from "@/data/projects";
import ProjectCover from "@/components/ProjectCover";
import { cn } from "@/lib/utils";

const MAX_TAGS = 5;

interface ProjectCardProps {
  project: Project;
  index: number;
  /** Heading level for the title; the card sits under an h2 on both pages. */
  headingLevel?: "h3" | "h2";
  className?: string;
}

/**
 * Whole-card click target via a stretched link on the title.
 * The external link sits above it (z-10) so both remain independently focusable.
 */
const ProjectCard = ({ project, index, headingLevel: Heading = "h3", className }: ProjectCardProps) => {
  const shownTools = project.tools.slice(0, MAX_TAGS);
  const hiddenCount = project.tools.length - shownTools.length;
  const externalLabel = project.linkLabel ?? "GitHub";

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col rounded-lg border border-border bg-card p-6 transition-colors hover:border-foreground/30 md:p-7",
        className,
      )}
    >
      <ProjectCover project={project} className="mb-6 transition-opacity group-hover:opacity-90" />

      <div className="label flex items-center justify-between gap-4">
        <span>
          <span className="text-primary">{String(index + 1).padStart(2, "0")}</span>
          <span aria-hidden> / </span>
          {project.platform}
        </span>
        {project.status === "working" && <span>{statusLabel(project.status)}</span>}
      </div>

      <Heading className="mt-6 text-xl font-semibold leading-snug tracking-tight md:text-[1.375rem]">
        <Link
          to={`/projects/${project.slug}`}
          className="outline-none after:absolute after:inset-0 after:rounded-lg focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ring"
        >
          {project.title}
        </Link>
      </Heading>

      <p className="mt-3 line-clamp-3 leading-relaxed text-muted-foreground">{project.description}</p>

      <ul aria-label="Technologies" className="mb-7 mt-6 flex flex-wrap gap-1.5">
        {shownTools.map((tool) => (
          <li key={tool} className="tag">
            {tool}
          </li>
        ))}
        {hiddenCount > 0 && (
          <li className="tag border-dashed" aria-label={`and ${hiddenCount} more`}>
            +{hiddenCount}
          </li>
        )}
      </ul>

      <div className="mt-auto flex items-center justify-between gap-4 border-t border-border pt-5 text-sm">
        <span aria-hidden className="inline-flex items-center gap-1.5 font-medium text-foreground">
          Details
          <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
        </span>
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-primary"
            aria-label={`${externalLabel}: ${project.title} (opens in a new tab)`}
            aria-describedby={project.linkNote ? `${project.slug}-link-note` : undefined}
          >
            {externalLabel}
            <ArrowUpRight size={15} aria-hidden />
          </a>
        )}
      </div>
      {project.url && project.linkNote && (
        <p id={`${project.slug}-link-note`} className="mt-3 text-right text-xs leading-snug text-muted-foreground">
          {project.linkNote}
        </p>
      )}
    </article>
  );
};

export default ProjectCard;
