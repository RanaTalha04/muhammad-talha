import { site } from "@/data/site";

export interface SeoInput {
  title: string;
  description: string;
  /** Route path, e.g. "/projects/lecture-chat". */
  path: string;
  /** Social preview image, absolute URL or site path. Defaults to the generic card. */
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  noindex?: boolean;
}

type Tag = { tag: "meta" | "link"; attrs: Record<string, string> };

const absolute = (url: string) => (url.startsWith("http") ? url : `${site.url}${url}`);

/**
 * Every per-route head tag. Used by <Seo> at runtime and by the postbuild
 * prerender, so the raw HTML and the hydrated page carry the same single set.
 */
export const seoTags = ({ title, description, path, image, imageAlt, type = "website", noindex }: SeoInput): Tag[] => {
  const url = `${site.url}${path === "/" ? "/" : path}`;
  const img = absolute(image ?? "/og-image.jpg");
  const alt = imageAlt ?? `${site.name}, AI Engineer`;
  return [
    { tag: "meta", attrs: { name: "description", content: description } },
    ...(noindex
      ? [{ tag: "meta" as const, attrs: { name: "robots", content: "noindex" } }]
      : [{ tag: "link" as const, attrs: { rel: "canonical", href: url } }]),
    { tag: "meta", attrs: { property: "og:title", content: title } },
    { tag: "meta", attrs: { property: "og:description", content: description } },
    { tag: "meta", attrs: { property: "og:type", content: type } },
    { tag: "meta", attrs: { property: "og:url", content: url } },
    { tag: "meta", attrs: { property: "og:image", content: img } },
    { tag: "meta", attrs: { property: "og:image:alt", content: alt } },
    { tag: "meta", attrs: { name: "twitter:title", content: title } },
    { tag: "meta", attrs: { name: "twitter:description", content: description } },
    { tag: "meta", attrs: { name: "twitter:image", content: img } },
  ];
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Head tags as HTML. data-rh lets react-helmet-async replace them on load instead of duplicating them. */
export const seoHtml = (input: SeoInput): string =>
  [
    `<title data-rh="true">${esc(input.title)}</title>`,
    ...seoTags(input).map(
      ({ tag, attrs }) =>
        `<${tag} data-rh="true" ${Object.entries(attrs)
          .map(([k, v]) => `${k}="${esc(v)}"`)
          .join(" ")} />`,
    ),
  ].join("\n    ");
