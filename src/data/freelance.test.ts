import { describe, expect, it } from "vitest";
import { freelance } from "@/data/freelance";
import { getProjectBySlug } from "@/data/projects";
import { getRoute } from "@/agent/content";

describe("freelance rows", () => {
  it.each(freelance.rows.map((r) => [r.slug, r] as const))("%s links to a real project page", (slug) => {
    expect(getProjectBySlug(slug)).toBeDefined();
  });

  it("appear in the homepage Markdown with links", () => {
    const md = getRoute("/").markdown;
    expect(md).toContain("## Freelance work");
    for (const r of freelance.rows) expect(md).toContain(`/projects/${r.slug})`);
  });
});
