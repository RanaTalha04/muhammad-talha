import ProjectCover from "@/components/ProjectCover";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import { getRoute } from "@/agent/content";
import { getProjectBySlug, howItWorks, statusLabel } from "@/data/projects";
import FlowDiagram from "@/components/FlowDiagram";
import Todo from "@/components/Todo";
import { site } from "@/data/site";

/**
 * One titled block of the project page. `hidden` drops it in production when
 * it only holds a TODO note; in dev it stays so the placeholder is visible.
 */
const Section = ({
  id,
  title,
  hidden = false,
  children,
}: {
  id: string;
  title: string;
  hidden?: boolean;
  children: React.ReactNode;
}) =>
  hidden && !import.meta.env.DEV ? null : (
    <section aria-labelledby={id} className="mt-14">
      <h2 id={id} className="mb-5 text-2xl font-semibold tracking-tight">
        {title}
      </h2>
      {children}
    </section>
  );

const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  const topBar = (
    <header className="border-b border-border">
      <div className="shell flex h-16 items-center justify-between">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft size={16} aria-hidden />
          All projects
        </Link>
        <ThemeToggle />
      </div>
    </header>
  );

  if (!project) {
    return (
      <div className="min-h-screen bg-background">
        <Seo
          title={`Project not found · ${site.name}`}
          description="This project page does not exist."
          path="/404"
          noindex
        />
        {topBar}
        <main className="shell py-24">
          <p className="label mb-4">404</p>
          <h1 className="text-heading-1 font-semibold">Project not found</h1>
          <p className="mt-4 text-muted-foreground">
            It may have been renamed.{" "}
            <Link to="/projects" className="text-link">
              Browse all projects
            </Link>
            .
          </p>
        </main>
      </div>
    );
  }

  const url = `${site.url}/projects/${project.slug}`;
  const linkLabel = project.linkLabel ?? "View on GitHub";

  return (
    <div className="min-h-screen bg-background">
      <Seo {...getRoute(`/projects/${project.slug}`)} />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: project.title,
            description: project.description,
            url,
            author: { "@type": "Person", name: "Muhammad Talha" },
            keywords: project.tools.join(", "),
          })}
        </script>
      </Helmet>

      {topBar}

      <main className="shell py-16 md:py-24">
        <article className="max-w-3xl">
          <p className="label mb-5">
            {project.platform} · {statusLabel(project.status)}
          </p>
          <h1 className="text-heading-1 font-semibold text-balance">{project.title}</h1>
          <p className="mt-5 text-xl leading-snug text-muted-foreground">{project.description}</p>

          <ProjectCover project={project} className="mt-10" />

          <Section id="problem" title="The problem" hidden={!project.problem}>
            {project.problem ? (
              <p className="text-lg leading-relaxed">{project.problem}</p>
            ) : (
              <Todo>{project.placeholders?.problem ?? "one or two sentences on why you built this"}</Todo>
            )}
          </Section>

          <Section id="how" title="How it works">
            {project.diagram && <FlowDiagram steps={project.diagram} title={`How ${project.title} works`} />}
            <p className="mt-8 text-lg leading-relaxed">{howItWorks(project)}</p>
            {project.highlights && project.highlights.length > 0 && (
              <ul className="mt-6 border-t border-border">
                {project.highlights.map((h) => (
                  <li key={h} className="border-b border-border py-3.5 leading-relaxed">
                    {h}
                  </li>
                ))}
              </ul>
            )}
          </Section>

          <Section id="results" title="Results" hidden={!project.results?.length}>
            {project.results && project.results.length > 0 && (
              <ul className="flex flex-wrap gap-3">
                {project.results.map((r) => (
                  <li key={r} className="rounded-md border border-border px-4 py-2.5 font-medium">
                    {r}
                  </li>
                ))}
              </ul>
            )}
            {(!project.results?.length || project.placeholders?.results) && (
              <Todo>{project.placeholders?.results ?? "measured results with numbers"}</Todo>
            )}
          </Section>

          <Section id="demo" title="Demo" hidden={!project.demo}>
            {project.demo?.kind === "video" && (
              <video
                src={project.demo.src}
                poster={project.demo.poster}
                controls
                playsInline
                preload="metadata"
                aria-label={project.demo.alt ?? `${project.title} demo video`}
                className="max-h-[80vh] w-auto max-w-full rounded-lg border border-border"
              />
            )}
            {project.demo?.kind === "image" && (
              <img
                src={project.demo.src}
                alt={project.demo.alt ?? `${project.title} demo`}
                loading="lazy"
                decoding="async"
                className="w-full rounded-lg border border-border"
              />
            )}
            {!project.demo && <Todo>{project.placeholders?.demo ?? "short demo GIF or video"}</Todo>}
            {project.screenshots && project.screenshots.length > 0 && (
              <div className="mt-6 space-y-4">
                {project.screenshots.map((src, i) => (
                  <img
                    key={src}
                    src={src}
                    alt={`${project.title} screenshot ${i + 1}`}
                    className="w-full rounded-lg border border-border"
                    loading="lazy"
                  />
                ))}
              </div>
            )}
          </Section>

          <Section
            id="learned"
            title={
              project.learned?.length && project.next?.length
                ? "What I learned and what I'd do next"
                : project.next?.length
                  ? "What I'd do next"
                  : "What I learned"
            }
            hidden={!project.learned?.length && !project.next?.length}
          >
            {project.learned && project.learned.length > 0 ? (
              <ul className="list-disc space-y-2 pl-5 text-lg leading-relaxed">
                {project.learned.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            ) : (
              <Todo>{project.placeholders?.learned ?? "2–3 points on what you learned"}</Todo>
            )}
            {project.next && project.next.length > 0 && (
              <ul className="mt-4 list-disc space-y-2 pl-5 text-lg leading-relaxed">
                {project.next.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            )}
          </Section>

          <Section id="stack" title="Tech stack and links">
            <dl className="space-y-6">
              <div>
                <dt className="label mb-1.5">Role</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt className="label mb-2">Tools</dt>
                <dd>
                  <ul className="flex flex-wrap gap-1.5">
                    {project.tools.map((tool) => (
                      <li key={tool} className="tag">
                        {tool}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
            {project.url && (
              <div className="mt-8 max-w-sm">
                <Button asChild size="lg" className="h-12 w-full px-6">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-describedby={project.linkNote ? "project-link-note" : undefined}
                  >
                    {linkLabel}
                    <ArrowUpRight aria-hidden />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </Button>
                {project.linkNote && (
                  <p id="project-link-note" className="mt-2 text-sm text-muted-foreground">
                    {project.linkNote}
                  </p>
                )}
              </div>
            )}
          </Section>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default ProjectDetail;
