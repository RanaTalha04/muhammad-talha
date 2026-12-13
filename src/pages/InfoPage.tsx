import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import Footer from "@/components/Footer";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import { agentRoutes, markdownToHtml } from "@/agent/content";
import { site } from "@/data/site";

export type InfoPath = "/about" | "/contact" | "/privacy" | "/developers";

const labels: Record<InfoPath, string> = {
  "/about": "About",
  "/contact": "Contact",
  "/privacy": "Privacy",
  "/developers": "Developers",
};

/** Sections reused from the home page; the other pages render their agent Markdown as prose. */
const sections: Partial<Record<InfoPath, ReactNode>> = {
  "/about": (
    <>
      <About />
      <Experience />
    </>
  ),
  "/contact": <Contact />,
};

/** Standalone trust pages (/about, /contact, /privacy, /developers). */
const InfoPage = ({ path }: { path: InfoPath }) => {
  const route = agentRoutes().find((r) => r.path === path)!;
  const [heading, ...rest] = route.markdown.split("\n\n");
  const lead = rest[0]?.replace(/^> /, "") ?? "";

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{route.title}</title>
        <meta name="description" content={route.description} />
        <link rel="canonical" href={`${site.url}${path}`} />
        <meta property="og:title" content={route.title} />
        <meta property="og:description" content={route.description} />
        <meta property="og:url" content={`${site.url}${path}`} />
      </Helmet>

      <header className="border-b border-border">
        <div className="shell flex h-16 items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft size={16} aria-hidden />
            Back to home
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main>
        <div className="shell pt-16 md:pt-24">
          <p className="label mb-5">{labels[path]}</p>
          <h1 className="text-heading-1 font-semibold">{heading.replace(/^# /, "")}</h1>
          {sections[path] && <p className="mt-4 max-w-xl text-lg text-muted-foreground">{lead}</p>}
        </div>
        {sections[path] ?? (
          <div
            className="shell doc py-12 md:py-16"
            dangerouslySetInnerHTML={{ __html: markdownToHtml(rest.join("\n\n")) }}
          />
        )}
      </main>
      <Footer />
    </div>
  );
};

export default InfoPage;
