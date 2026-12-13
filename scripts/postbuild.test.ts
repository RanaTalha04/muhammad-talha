import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import sharp from "sharp";
import { agentRoutes } from "@/agent/content";
import { projects } from "@/data/projects";

const dist = join(__dirname, "..", "dist");
const built = existsSync(join(dist, "404.md"));

/** Checks the output of `npm run build`; skipped until a build has run. */
describe.skipIf(!built)("postbuild output", () => {
  it.each(agentRoutes().map((r) => r.path))("%s has prerendered HTML and Markdown", (path) => {
    const html = readFileSync(join(dist, path, "index.html"), "utf8");
    expect(html).not.toContain('<div id="root"></div>');
    expect(html).toMatch(/<script type="module"[^>]*src="\/assets\//);
    expect(readFileSync(join(dist, path, "index.md"), "utf8").length).toBeGreaterThan(100);
    for (const tag of ['property="og:title"', 'property="og:url"', 'rel="canonical"', "<title"]) {
      expect(html.split(tag).length - 1, `${path} ${tag}`).toBe(1);
    }
  });

  it("replaces %SITE_URL% everywhere and writes sitemap.xml and robots.txt", () => {
    expect(readFileSync(join(dist, "index.html"), "utf8")).not.toContain("%SITE_URL%");
    expect(readFileSync(join(dist, "sitemap.xml"), "utf8")).toContain("<urlset");
    expect(readFileSync(join(dist, "robots.txt"), "utf8")).toContain("Sitemap:");
  });

  it.each(projects.filter((p) => p.image).map((p) => p.slug))("og/%s.jpg is 1200x630", async (slug) => {
    const { width, height } = await sharp(join(dist, "og", `${slug}.jpg`)).metadata();
    expect([width, height]).toEqual([1200, 630]);
  });

  it("writes a noindex 404 page and a Markdown 404 body, with no SPA catch-all", () => {
    expect(readFileSync(join(dist, "404.html"), "utf8")).toContain('content="noindex"');
    expect(readFileSync(join(dist, "404.md"), "utf8")).toContain("/llms.txt");
    expect(readFileSync(join(dist, "_redirects"), "utf8")).toMatch(/^\/\*\s+\/404\.html\s+404$/m);
  });
});
