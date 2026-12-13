import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { agentRoutes, markdownToHtml, notFoundMarkdown } from "@/agent/content";
import { renderPage } from "@/agent/render";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";

const text = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const headingLevels = (html: string) => [...html.matchAll(/<h([1-6])>/g)].map((m) => Number(m[1]));

const routes = agentRoutes();

describe("agent routes", () => {
  it("covers home, project list, every project, and the trust pages", () => {
    const paths = routes.map((r) => r.path);
    expect(paths).toEqual(
      expect.arrayContaining(["/", "/projects", "/about", "/contact", "/privacy", "/developers"]),
    );
    for (const p of projects) expect(paths).toContain(`/projects/${p.slug}`);
    expect(new Set(paths).size).toBe(paths.length);
  });

  it.each(routes.map((r) => [r.path, r] as const))("%s has crawlable HTML: one h1, sequential headings, 500+ chars", (_, route) => {
    const html = markdownToHtml(route.markdown);
    const levels = headingLevels(html);
    expect(levels.filter((l) => l === 1)).toHaveLength(1);
    expect(levels[0]).toBe(1);
    levels.forEach((l, i) => i > 0 && expect(l - levels[i - 1]).toBeLessThanOrEqual(1));
    // Notes are short posts written by hand; their length is the author's call.
    if (!route.path.startsWith("/notes")) expect(text(html).length).toBeGreaterThanOrEqual(500);
  });

  it("gives /about, /contact and /privacy at least 500 characters of Markdown", () => {
    for (const p of ["/about", "/contact", "/privacy"]) {
      expect(routes.find((r) => r.path === p)!.markdown.length).toBeGreaterThanOrEqual(500);
    }
  });

  it("404 Markdown explains the error and points to llms.txt and the sitemap", () => {
    expect(notFoundMarkdown.length).toBeGreaterThanOrEqual(20);
    expect(notFoundMarkdown).toContain("/llms.txt");
    expect(notFoundMarkdown).toContain("/sitemap.xml");
  });
});

describe("markdownToHtml", () => {
  it("converts headings, lists, quotes, links and code, escaping HTML", () => {
    const html = markdownToHtml("# T\n\n> q\n\n- [a](https://x.y) **b**\n- `c`\n\n<script>\n\n```\nx < y\n```");
    expect(html).toContain("<h1>T</h1>");
    expect(html).toContain("<blockquote><p>q</p></blockquote>");
    expect(html).toContain('<li><a href="https://x.y">a</a> <strong>b</strong></li><li><code>c</code></li>');
    expect(html).toContain("<p>&lt;script&gt;</p>");
    expect(html).toContain("<pre><code>x &lt; y</code></pre>");
  });
});

describe("renderPage", () => {
  const template =
    '<html><head><title>Old</title><meta property="og:site_name" content="x" /></head><body><div id="root"></div></body></html>';
  const count = (html: string, needle: string) => html.split(needle).length - 1;

  it("writes one set of per-route head tags and fills #root", () => {
    const route = routes.find((r) => r.path === "/projects/lecture-chat")!;
    const html = renderPage(template, route);
    expect(count(html, "<title")).toBe(1);
    expect(html).toContain(`<title data-rh="true">${route.title.replace(/&/g, "&amp;")}</title>`);
    for (const tag of ['property="og:title"', 'property="og:url"', 'property="og:description"', 'rel="canonical"', 'name="description"']) {
      expect(count(html, tag)).toBe(1);
    }
    expect(html).toContain('rel="canonical" href="https://talhashahid.netlify.app/projects/lecture-chat"');
    expect(html).toContain('property="og:type" content="article"');
    expect(html).toContain('<link rel="alternate" type="text/markdown" href="/projects/lecture-chat/index.md" />');
    expect(html).not.toContain('<div id="root"></div>');
    expect(html).toContain("<h1>Lecture Chat</h1>");
  });

  it("marks the 404 page noindex, without a canonical", () => {
    const html = renderPage(template, { ...routes[0], path: "/404", noindex: true });
    expect(html).toContain('name="robots" content="noindex"');
    expect(html).not.toContain('rel="canonical"');
  });
});

describe("homepage JSON-LD", () => {
  const html = readFileSync(join(__dirname, "..", "..", "index.html"), "utf8");
  const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)![1]);
  const person = ld["@graph"].find((n: { "@type": string }) => n["@type"] === "Person");

  it("has a Person with a description, linked from a ProfilePage", () => {
    expect(person.description.length).toBeGreaterThan(50);
    const profilePage = ld["@graph"].find((n: { "@type": string }) => n["@type"] === "ProfilePage");
    expect(profilePage.mainEntity["@id"]).toBe(person["@id"]);
  });

  it("matches the profile data", () => {
    expect(person.knowsAbout).toEqual(profile.knowsAbout);
    expect(person.description).toBe(profile.summary);
  });

  it("lists knowsAbout terms that also appear in the homepage text", () => {
    const home = routes.find((r) => r.path === "/")!.markdown.toLowerCase();
    for (const term of person.knowsAbout) expect(home).toContain(term.toLowerCase());
  });
});
