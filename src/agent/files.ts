import { site } from "@/data/site";
import type { AgentRoute } from "@/agent/content";

const priority = (path: string) => (path === "/" ? "1.0" : path === "/projects" ? "0.9" : path.startsWith("/projects/") ? "0.7" : "0.6");

/** sitemap.xml built from the route list, so every project page is always included. */
export const sitemapXml = (routes: AgentRoute[]): string =>
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...routes.map(
      (r) =>
        `  <url><loc>${site.url}${r.path === "/" ? "/" : r.path}</loc><changefreq>${r.path === "/" || r.path === "/projects" ? "weekly" : "monthly"}</changefreq><priority>${priority(r.path)}</priority></url>`,
    ),
    "</urlset>",
    "",
  ].join("\n");

export const robotsTxt = (): string =>
  ["Googlebot", "Bingbot", "Twitterbot", "facebookexternalhit", "*"]
    .map((agent) => `User-agent: ${agent}\nAllow: /\n`)
    .join("\n") + `\nSitemap: ${site.url}/sitemap.xml\n`;
