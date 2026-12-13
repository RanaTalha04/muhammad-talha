/** Pure helpers for Markdown content negotiation, shared by the edge function and its tests. */

const qualityOf = (accept: string, type: string): number => {
  let best = -1;
  for (const part of accept.split(",")) {
    const [media, ...params] = part.trim().toLowerCase().split(";").map((s) => s.trim());
    if (media !== type) continue;
    const q = params.find((p) => p.startsWith("q="));
    best = Math.max(best, q ? Number(q.slice(2)) || 0 : 1);
  }
  return best;
};

/** True when the client explicitly prefers text/markdown over text/html. Wildcards alone mean HTML. */
export const wantsMarkdown = (accept: string | null): boolean => {
  if (!accept) return false;
  const md = qualityOf(accept, "text/markdown");
  return md > 0 && md >= qualityOf(accept, "text/html");
};

/** Static Markdown file for a page path, or null for files such as /llms.txt or /assets/app.js. */
export const markdownPathFor = (pathname: string): string | null => {
  const clean = pathname.replace(/\/+$/, "");
  const last = clean.split("/").pop() ?? "";
  if (last.includes(".")) return null;
  return `${clean}/index.md`;
};

export const MARKDOWN_TYPE = "text/markdown; charset=utf-8";
