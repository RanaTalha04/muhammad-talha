import { useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import ThemeToggle from "@/components/ThemeToggle";
import Footer from "@/components/Footer";
import { projects, type ProjectStatus } from "@/data/projects";
import { cn } from "@/lib/utils";
import { site } from "@/data/site";

type Filter = "all" | ProjectStatus;

const filterLabels: Record<Filter, string> = {
  all: "All",
  completed: "Completed",
  working: "In progress",
};

const countFor = (f: Filter) => (f === "all" ? projects.length : projects.filter((p) => p.status === f).length);

const AllProjects = () => {
  const [filter, setFilter] = useState<Filter>("all");
  const filters = (["all", "completed", "working"] as Filter[]).filter((f) => f === "all" || countFor(f) > 0);
  const filtered = projects.filter((p) => filter === "all" || p.status === filter);

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>All Projects · Muhammad Talha</title>
        <meta
          name="description"
          content="Complete list of Muhammad Talha's machine learning, NLP, generative AI, and backend projects."
        />
        <link rel="canonical" href={`${site.url}/projects`} />
        <meta property="og:title" content="All Projects · Muhammad Talha" />
        <meta property="og:description" content="Machine learning, NLP, and data science projects by Muhammad Talha." />
        <meta property="og:url" content={`${site.url}/projects`} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "All Projects · Muhammad Talha",
            url: `${site.url}/projects`,
          })}
        </script>
      </Helmet>

      <header className="border-b border-border">
        <div className="shell flex h-16 items-center justify-between">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft size={16} aria-hidden />
            Back to home
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main className="shell py-16 md:py-24">
        <p className="label mb-5">Archive</p>
        <h1 className="text-heading-1 font-semibold">All projects.</h1>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground">
          Everything I've built, from ML pipelines to NLP research and backend services.
        </p>

        {filters.length > 2 && (
          <div role="group" aria-label="Filter projects" className="mt-10 flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={cn(
                  "rounded-md border px-3.5 py-1.5 text-sm transition-colors",
                  filter === f
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground",
                )}
              >
                {filterLabels[f]} <span className="font-mono text-xs opacity-70">{countFor(f)}</span>
              </button>
            ))}
          </div>
        )}

        <h2 className="sr-only">Project list</h2>
        <ul className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((project, i) => (
            <li key={project.slug}>
              <ProjectCard project={project} index={i} />
            </li>
          ))}
        </ul>

        {filtered.length === 0 && (
          <p className="py-16 text-center text-muted-foreground">No projects in this category yet.</p>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default AllProjects;
