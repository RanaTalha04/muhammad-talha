import { describe, expect, it } from "vitest";
import { agentRoutes } from "@/agent/content";
import { robotsTxt, sitemapXml } from "@/agent/files";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

describe("generated files", () => {
  const xml = sitemapXml(agentRoutes());

  it("sitemap lists every project page from the data", () => {
    for (const p of projects) expect(xml).toContain(`<loc>${site.url}/projects/${p.slug}</loc>`);
    expect(xml).toContain(`<loc>${site.url}/</loc>`);
    expect(xml.match(/<url>/g)).toHaveLength(agentRoutes().length);
  });

  it("robots.txt allows crawling and points to the sitemap on the configured origin", () => {
    expect(robotsTxt()).toContain("User-agent: *\nAllow: /");
    expect(robotsTxt()).toContain(`Sitemap: ${site.url}/sitemap.xml`);
  });

  it("projects with a cover get their own 1200x630 social card", () => {
    for (const r of agentRoutes().filter((r) => r.path.startsWith("/projects/"))) {
      const p = projects.find((p) => r.path.endsWith(`/${p.slug}`))!;
      expect(r.image).toBe(p.image ? `/og/${p.slug}.jpg` : undefined);
    }
  });
});
