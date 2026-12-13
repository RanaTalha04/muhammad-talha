import { markdownToHtml, type AgentRoute } from "@/agent/content";
import { seoHtml } from "@/lib/seo";

/**
 * Fills the built index.html for one route: the route's single set of head
 * tags (title, description, canonical, og:*, twitter:*), plus its content
 * inside #root. React's createRoot replaces that content on load, and Helmet
 * takes over the data-rh tags, so the browser view is unchanged.
 */
export const renderPage = (template: string, route: AgentRoute & { noindex?: boolean }): string => {
  const markdownHref = route.noindex ? "/404.md" : `${route.path.replace(/\/$/, "")}/index.md`;
  const head = [
    seoHtml(route),
    `<link rel="alternate" type="text/markdown" href="${markdownHref}" />`,
  ].join("\n    ");
  return template
    .replace(/\s*<title>[^<]*<\/title>/, "")
    .replace("</head>", `  ${head}\n  </head>`)
    .replace(
      /<div id="root"><\/div>/,
      `<div id="root"><main class="shell" style="padding:4rem 1rem">${markdownToHtml(route.markdown)}</main></div>`,
    );
};
