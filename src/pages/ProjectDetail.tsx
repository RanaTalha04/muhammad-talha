import ProjectCover from "@/components/ProjectCover";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";
import Footer from "@/components/Footer";
import { getProjectBySlug, statusLabel } from "@/data/projects";
import { site } from "@/data/site";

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
        {topBar}
        <main className="shell py-24">
          <p className="label mb-4">404</p>
          <h1 className="text-heading-1 font-semibold">Project not found.</h1>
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
      <Helmet>
        <title>{`${project.title} · Muhammad Talha`}</title>
        <meta name="description" content={project.description} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={`${project.title} · Muhammad Talha`} />
        <meta property="og:description" content={project.description} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="article" />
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
        <article className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <p className="label mb-5">
              {project.platform} · {statusLabel(project.status)}
            </p>
            <h1 className="text-heading-1 font-semibold text-balance">{project.title}</h1>
            <p className="mt-5 text-xl leading-snug text-muted-foreground">{project.description}</p>

            <ProjectCover project={project} className="mt-10" />

            {project.video && (
              <video
                src={project.video.src}
                poster={project.video.poster}
                controls
                playsInline
                preload="metadata"
                aria-label={`${project.title} demo video`}
                className="mx-auto mt-10 max-h-[80vh] w-auto max-w-full rounded-lg border border-border"
              />
            )}

            {project.screenshots && project.screenshots.length > 0 && (
              <div className="mt-10 space-y-4">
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

            <section aria-labelledby="overview" className="mt-12">
              <h2 id="overview" className="label mb-4">
                Overview
              </h2>
              <p className="max-w-[65ch] text-lg leading-relaxed">{project.longDescription || project.description}</p>
            </section>

            {project.highlights && project.highlights.length > 0 && (
              <section aria-labelledby="highlights" className="mt-12">
                <h2 id="highlights" className="label mb-4">
                  Highlights
                </h2>
                <ul className="border-t border-border">
                  {project.highlights.map((h) => (
                    <li key={h} className="border-b border-border py-3.5 leading-relaxed">
                      {h}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="space-y-8 border-t border-border pt-6 lg:sticky lg:top-8">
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
                <div>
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
            </div>
          </aside>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default ProjectDetail;
