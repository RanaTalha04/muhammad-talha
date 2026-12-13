import { useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import ThemeToggle from "@/components/ThemeToggle";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import { getRoute } from "@/agent/content";
import { projects, type ProjectStatus } from "@/data/projects";
import { cn } from "@/lib/utils";
import { site } from "@/data/site";

type Filter = "all" | ProjectStatus;

const filterLabels: Record<Filter, string> = {
  all: "All",
  completed: "Completed",
  working: "In progress",
};

/** Non-AI work goes under "Other projects", outside the filters. */
const aiProjects = projects.filter((p) => p.category !== "other");
const otherProjects = projects.filter((p) => p.category === "other");

const countFor = (f: Filter) => (f === "all" ? aiProjects.length : aiProjects.filter((p) => p.status === f).length);

const AllProjects = () => {
  const [filter, setFilter] = useState<Filter>("all");
  const filters = (["all", "completed", "working"] as Filter[]).filter((f) => f === "all" || countFor(f) > 0);
  const filtered = aiProjects.filter((p) => filter === "all" || p.status === filter);

  return (
    <div className="min-h-screen bg-background">
      <Seo {...getRoute("/projects")} />
      <Helmet>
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
        <h1 className="text-heading-1 font-semibold">All projects</h1>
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

        {otherProjects.length > 0 && (
          <section aria-labelledby="other-projects" className="mt-20">
            <h2 id="other-projects" className="text-2xl font-semibold tracking-tight">
              Other projects
            </h2>
            <ul className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {otherProjects.map((project, i) => (
                <li key={project.slug}>
                  <ProjectCard project={project} index={aiProjects.length + i} />
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default AllProjects;
