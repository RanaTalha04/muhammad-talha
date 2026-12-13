import { describe, expect, it } from "vitest";
import { allNotes, isPublished, parseNote, publishedNotes } from "@/data/notes";
import { agentRoutes } from "@/agent/content";
import { sitemapXml } from "@/agent/files";

describe("notes", () => {
  it("parses frontmatter, ignoring # comments, and keeps the body", () => {
    const n = parseNote("x", '---\n# a comment\ntitle: "Hello"\ndate: "2026-12-20"\ndraft: false\n---\nBody text.\n');
    expect(n).toEqual({ slug: "x", title: "Hello", date: "2026-12-20", draft: false, body: "Body text." });
    expect(isPublished(n)).toBe(true);
  });

  it("treats drafts and empty notes as unpublished", () => {
    expect(isPublished(parseNote("a", "---\ntitle: A\ndraft: true\n---\nText"))).toBe(false);
    expect(isPublished(parseNote("b", "---\ntitle: B\n---\n"))).toBe(false);
  });

  it("loads the example note as an unpublished placeholder, so it never goes live", () => {
    const example = allNotes.find((n) => n.slug === "example")!;
    expect(example.title).toContain("[[PLACEHOLDER");
    expect(example.body).toBe("");
    expect(publishedNotes.find((n) => n.slug === "example")).toBeUndefined();
  });

  it("only published notes get prerendered pages and sitemap entries", () => {
    const paths = agentRoutes().map((r) => r.path);
    expect(paths.includes("/notes")).toBe(publishedNotes.length > 0);
    expect(paths).not.toContain("/notes/example");
    for (const n of publishedNotes) expect(sitemapXml(agentRoutes())).toContain(`/notes/${n.slug}<`);
  });
});
