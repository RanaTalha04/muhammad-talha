/**
 * Short posts from content/notes/*.md. Each file starts with a frontmatter block:
 *
 *   ---
 *   title: "What I learned training Urdu sentiment models"
 *   date: "2026-12-20"
 *   draft: false
 *   ---
 *   Body in Markdown (paragraphs, ## headings, - lists, > quotes, [links](url), **bold**, `code`).
 */
export interface Note {
  slug: string;
  title: string;
  date: string;
  draft: boolean;
  body: string;
}

/** Splits frontmatter (key: value lines, # comments ignored) from the Markdown body. */
export const parseNote = (slug: string, raw: string): Note => {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  const meta: Record<string, string> = {};
  for (const line of (match?.[1] ?? "").split(/\r?\n/)) {
    const m = line.match(/^(\w+):\s*(.*)$/);
    if (m && !line.startsWith("#")) meta[m[1]] = m[2].trim().replace(/^"(.*)"$/, "$1");
  }
  return {
    slug,
    title: meta.title || slug,
    date: meta.date ?? "",
    draft: meta.draft === "true",
    body: (match ? match[2] : raw).trim(),
  };
};

/** Published = not a draft and has a body. Only these go live, into the sitemap and the agent Markdown. */
export const isPublished = (n: Note) => !n.draft && n.body.length > 0;

const files = import.meta.glob("/content/notes/*.md", { query: "?raw", import: "default", eager: true }) as Record<
  string,
  string
>;

/** Every note, newest first. */
export const allNotes: Note[] = Object.entries(files)
  .map(([path, raw]) => parseNote(path.split("/").pop()!.replace(/\.md$/, ""), raw))
  .sort((a, b) => b.date.localeCompare(a.date));

export const publishedNotes = allNotes.filter(isPublished);

/** What the pages show: everything in `npm run dev`, published notes in production. */
export const visibleNotes = import.meta.env.DEV ? allNotes : publishedNotes;
