import type { Config, Context } from "@netlify/edge-functions";
import { MARKDOWN_TYPE, markdownPathFor, wantsMarkdown } from "../lib/negotiate.ts";

/**
 * Serves the prebuilt Markdown version of a page (dist/<path>/index.md) when
 * the request prefers text/markdown, with a real 404 for unknown paths.
 * Everything else passes through, with Vary: Accept so caches keep the two apart.
 */
export default async (request: Request, context: Context) => {
  const url = new URL(request.url);

  if (url.pathname.endsWith(".md")) {
    const res = await context.next();
    const headers = new Headers(res.headers);
    if (res.ok) headers.set("Content-Type", MARKDOWN_TYPE);
    return new Response(res.body, { status: res.status, headers });
  }

  const mdPath = markdownPathFor(url.pathname);
  if (mdPath && wantsMarkdown(request.headers.get("accept"))) {
    const page = await fetch(new URL(mdPath, url));
    const found = page.ok;
    const body = found ? page : await fetch(new URL("/404.md", url));
    return new Response(await body.text(), {
      status: found ? 200 : 404,
      headers: { "Content-Type": MARKDOWN_TYPE, Vary: "Accept", "Cache-Control": "public, max-age=0, must-revalidate" },
    });
  }

  const res = await context.next();
  if (!mdPath) return res;
  const headers = new Headers(res.headers);
  headers.set("Vary", ["Accept", headers.get("Vary")].filter(Boolean).join(", "));
  return new Response(res.body, { status: res.status, headers });
};

export const config: Config = {
  path: "/*",
  excludedPath: ["/assets/*", "/resumes/*", "/videos/*"],
};
