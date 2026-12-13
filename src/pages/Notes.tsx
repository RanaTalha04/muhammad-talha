import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import Todo from "@/components/Todo";
import NotFound from "@/pages/NotFound";
import { markdownToHtml } from "@/agent/content";
import { isPublished, publishedNotes, visibleNotes } from "@/data/notes";
import { site } from "@/data/site";

const TopBar = ({ to, label }: { to: string; label: string }) => (
  <header className="border-b border-border">
    <div className="shell flex h-16 items-center justify-between">
      <Link
        to={to}
        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft size={16} aria-hidden />
        {label}
      </Link>
      <ThemeToggle />
    </div>
  </header>
);

/** /notes: list of short posts from content/notes/. */
export const NotesIndex = () => (
  <div className="min-h-screen bg-background">
    <Seo
      title={`Notes · ${site.name}`}
      description={`Short posts by ${site.name} about what I'm building and learning.`}
      path="/notes"
      noindex={publishedNotes.length === 0}
    />
    <TopBar to="/" label="Back to home" />
    <main className="shell py-16 md:py-24">
      <h1 className="text-heading-1 font-semibold">Notes</h1>
      <p className="mt-4 max-w-xl text-lg text-muted-foreground">Short posts about what I'm building and learning.</p>
      {visibleNotes.length === 0 ? (
        <p className="mt-12 text-muted-foreground">Nothing here yet.</p>
      ) : (
        <ul className="mt-12 max-w-3xl space-y-6">
          {visibleNotes.map((n) => (
            <li key={n.slug}>
              <Link to={`/notes/${n.slug}`} className="text-xl font-semibold tracking-tight hover:text-primary">
                {n.title}
              </Link>
              {n.date && <p className="mt-1 text-sm text-muted-foreground">{n.date}</p>}
              {!isPublished(n) && <Todo>draft or empty note: content/notes/{n.slug}.md (hidden in production)</Todo>}
            </li>
          ))}
        </ul>
      )}
    </main>
    <Footer />
  </div>
);

/** /notes/:slug: one post. */
export const NoteDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const note = visibleNotes.find((n) => n.slug === slug);
  if (!note) return <NotFound />;

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title={`${note.title} · ${site.name}`}
        description={note.body.split("\n\n")[0].slice(0, 160) || note.title}
        path={`/notes/${note.slug}`}
        type="article"
        noindex={!isPublished(note)}
      />
      <TopBar to="/notes" label="All notes" />
      <main className="shell py-16 md:py-24">
        <article className="max-w-3xl">
          <h1 className="text-heading-1 font-semibold text-balance">{note.title}</h1>
          {note.date && <p className="mt-3 text-muted-foreground">{note.date}</p>}
          {note.body ? (
            <div className="doc mt-10" dangerouslySetInnerHTML={{ __html: markdownToHtml(note.body) }} />
          ) : (
            <Todo>write this note in content/notes/{note.slug}.md</Todo>
          )}
        </article>
      </main>
      <Footer />
    </div>
  );
};
