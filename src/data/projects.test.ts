import { describe, expect, it } from "vitest";
import { featuredProjects, howItWorks, projects } from "@/data/projects";
import { getRoute } from "@/agent/content";

const source = (p: (typeof projects)[number]) => [p.longDescription ?? "", p.description, ...(p.highlights ?? [])].join(" ");

describe("project page content", () => {
  it("features the AI projects in the agreed order, without Statup", () => {
    expect(featuredProjects.map((p) => p.slug)).toEqual([
      "lecture-chat",
      "sentiment-analysis-pakistani-dramas",
      "customer-service-draft-agent-with-approval-gate",
      "next-gen-ai-desktop-assistant",
    ]);
    expect(projects.find((p) => p.slug === "statup")?.category).toBe("other");
  });

  it.each(projects.filter((p) => p.problem).map((p) => [p.slug, p] as const))(
    "%s: 'The problem' is copied from the existing description, not new text",
    (_, p) => {
      expect(p.longDescription).toContain(p.problem);
      expect(howItWorks(p)).not.toContain(p.problem);
    },
  );

  it.each(projects.filter((p) => p.results?.length).map((p) => [p.slug, p] as const))(
    "%s: every number in Results already appears in the project text",
    (_, p) => {
      for (const r of p.results!) {
        for (const n of r.match(/\d+(\.\d+)?%?/g) ?? []) expect(source(p)).toContain(n);
      }
    },
  );

  it("project Markdown follows the page section order", () => {
    const md = getRoute("/projects/lecture-chat").markdown;
    const order = ["## The problem", "## How it works", "## Tech stack", "## Links"].map((h) => md.indexOf(h));
    expect(order.every((i) => i > 0)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
    expect(md).toContain("PDF upload → PyMuPDF chunking → Embeddings → ChromaDB");
  });
});
