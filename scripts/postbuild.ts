/**
 * Runs after `vite build`: writes a static HTML file and a Markdown file for
 * every route so content is readable without JavaScript, plus dist/404.html
 * (served by Netlify with a real 404 status) and dist/404.md.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { agentRoutes, notFoundMarkdown } from "../src/agent/content";
import { renderPage } from "../src/agent/render";
import { site } from "../src/data/site";

const dist = join(import.meta.dirname ?? __dirname, "..", "dist");
const template = readFileSync(join(dist, "index.html"), "utf8");

const write = (file: string, content: string) => {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
};

const routes = agentRoutes();
for (const route of routes) {
  const dir = join(dist, route.path);
  write(join(dir, "index.html"), renderPage(template, route));
  write(join(dir, "index.md"), route.markdown);
}

write(
  join(dist, "404.html"),
  renderPage(template, {
    path: "/404",
    title: `Page not found · ${site.name}`,
    description: "This page does not exist.",
    markdown: notFoundMarkdown,
    noindex: true,
  }),
);
write(join(dist, "404.md"), notFoundMarkdown);

console.log(`postbuild: wrote ${routes.length} pages (+404) as HTML and Markdown`);
