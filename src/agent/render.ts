import { site } from "@/data/site";
import { markdownToHtml, type AgentRoute } from "@/agent/content";

const attr = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/**
 * Fills the built index.html for one route: per-route title, description and
 * canonical, plus the route's content inside #root. React's createRoot
 * replaces that content on load, so the browser view is unchanged.
 */
export const renderPage = (template: string, route: AgentRoute & { noindex?: boolean }): string => {
  const canonical = `${site.url}${route.path === "/" ? "/" : route.path}`;
  let html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${attr(route.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*"/, `$1${attr(route.description)}"`)
    .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${canonical}"`)
    .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${canonical}"`)
    .replace(
      /<div id="root"><\/div>/,
      `<div id="root"><main class="shell" style="padding:4rem 1rem">${markdownToHtml(route.markdown)}</main></div>`,
    );
  if (route.noindex) {
    html = html
      .replace(/\s*<link rel="canonical"[^>]*>/, "")
      .replace("</head>", '<meta name="robots" content="noindex" />\n  </head>');
  }
  html = html.replace(
    "</head>",
    `<link rel="alternate" type="text/markdown" href="${route.noindex ? "/404.md" : `${route.path.replace(/\/$/, "")}/index.md`}" />\n  </head>`,
  );
  return html;
};
