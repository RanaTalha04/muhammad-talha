import { site } from "@/data/site";
import { profile, focusAreas } from "@/data/profile";
import { featuredProjects, howItWorks, projects, type Project } from "@/data/projects";
import { experiences, education, type TimelineItem } from "@/data/experience";
import { certifications } from "@/data/certifications";
import { skillGroups } from "@/data/skills";
import { freelance } from "@/data/freelance";
import { publishedNotes, type Note } from "@/data/notes";

/**
 * Agent-facing content for every route. Markdown is the source of truth; the
 * HTML fallback (served in the raw page before JavaScript runs) is derived
 * from it, so crawlers that skip JS and agents asking for text/markdown see
 * the same text.
 */
export interface AgentRoute {
  /** URL path without trailing slash ("/" for home). */
  path: string;
  title: string;
  description: string;
  markdown: string;
  /** Social preview image path; defaults to the generic card. */
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
}

const abs = (path: string) => `${site.url}${path}`;

const discovery = [
  "## Find more",
  "",
  `- [llms.txt](${abs("/llms.txt")}): site index for language models`,
  `- [Sitemap](${abs("/sitemap.xml")}): every page on this site`,
  `- [For agents and developers](${abs("/developers")}): how to read this site as Markdown`,
].join("\n");

const timeline = (items: TimelineItem[]) =>
  items
    .map((i) =>
      [
        `### ${i.title}, ${i.organization}`,
        "",
        `${i.period}${i.location ? ` · ${i.location}` : ""}`,
        "",
        ...i.points.map((p) => `- ${p}`),
        ...(i.technologies?.length ? [`- Tools: ${i.technologies.join(", ")}`] : []),
      ].join("\n"),
    )
    .join("\n\n");

const projectSummary = (p: Project, level: "##" | "###") =>
  [
    `${level} [${p.title}](${abs(`/projects/${p.slug}`)})`,
    "",
    `${p.platform} · ${p.role} · ${p.status === "completed" ? "Completed" : "In progress"}`,
    "",
    p.description,
    "",
    `Tools: ${p.tools.join(", ")}`,
  ].join("\n");

const contactList = [
  `- Email: [${site.email}](mailto:${site.email})`,
  ...(site.whatsapp ? [`- WhatsApp: [+${site.whatsapp}](https://wa.me/${site.whatsapp})`] : []),
  `- LinkedIn: [${site.linkedin.handle}](${site.linkedin.url})`,
  `- GitHub: [${site.github.handle}](${site.github.url})`,
  `- Resume (PDF): [${abs(site.resume.path)}](${abs(site.resume.path)})`,
  `- Location: ${site.location}`,
].join("\n");

const skillList = skillGroups.map((g) => `- **${g.name}**: ${g.items.join(", ")}`).join("\n");

const certList = certifications.map((c) => `- ${c.title}, ${c.issuer}${c.date ? ` (${c.date})` : ""}`).join("\n");

const page = (...blocks: string[]) => blocks.filter(Boolean).join("\n\n") + "\n";

const home = (): AgentRoute => ({
  path: "/",
  title: `${site.name} · AI Engineer (NLP, RAG, ML)`,
  description: profile.summary,
  markdown: page(
    `# ${site.name}, AI Engineer`,
    `> ${profile.summary}`,
    `Looking for work: ${site.seeking}${site.startDate ? ` I can start ${site.startDate}.` : ""}`,
    focusAreas.map((a) => `- **${a.title}**: ${a.detail}`).join("\n"),
    "## About",
    ...profile.bio,
    "## Experience",
    timeline(experiences),
    "## Education",
    timeline(education),
    "## Featured projects",
    featuredProjects.map((p) => projectSummary(p, "###"))
      .join("\n\n"),
    `[See all ${projects.length} projects](${abs("/projects")})`,
    "## Skills",
    skillList,
    "## Freelance work",
    freelance.intro,
    freelance.rows
      .map((r) => `- **${r.title}.** ${r.text} Like [${r.like}](${abs(`/projects/${r.slug}`)}).`)
      .join("\n"),
    `[Email me about a project](mailto:${site.email})`,
    certifications.length ? "## Certificates" : "",
    certList,
    "## Contact",
    contactList,
    discovery,
  ),
});

const allProjects = (): AgentRoute => ({
  path: "/projects",
  title: `All Projects · ${site.name}`,
  description: "Complete list of Muhammad Talha's machine learning, NLP, generative AI, and backend projects.",
  markdown: page(
    "# All projects",
    "Everything I've built, from ML pipelines to NLP research and backend services.",
    projects
      .filter((p) => p.category !== "other")
      .map((p) => projectSummary(p, "##"))
      .join("\n\n"),
    "## Other projects",
    projects
      .filter((p) => p.category === "other")
      .map((p) => projectSummary(p, "###"))
      .join("\n\n"),
    discovery,
  ),
});

const projectRoute = (p: Project): AgentRoute => ({
  path: `/projects/${p.slug}`,
  title: `${p.title} · ${site.name}`,
  description: p.description,
  type: "article",
  ...(p.image ? { image: `/og/${p.slug}.jpg`, imageAlt: `${p.title} preview` } : {}),
  markdown: page(
    `# ${p.title}`,
    `${p.platform} · ${p.role} · ${p.status === "completed" ? "Completed" : "In progress"}`,
    p.description,
    p.problem ? "## The problem" : "",
    p.problem ?? "",
    "## How it works",
    p.diagram?.join(" → ") ?? "",
    howItWorks(p),
    p.highlights?.map((h) => `- ${h}`).join("\n") ?? "",
    p.results?.length ? "## Results" : "",
    p.results?.map((r) => `- ${r}`).join("\n") ?? "",
    p.learned?.length ? "## What I learned" : "",
    p.learned?.map((l) => `- ${l}`).join("\n") ?? "",
    p.next?.length ? "## What I'd do next" : "",
    p.next?.map((n) => `- ${n}`).join("\n") ?? "",
    "## Tech stack",
    p.tools.map((t) => `- ${t}`).join("\n"),
    "## Links",
    [
      ...(p.url ? [`- ${p.linkLabel ?? "GitHub"}: [${p.url}](${p.url})${p.linkNote ? ` (${p.linkNote})` : ""}`] : []),
      `- [All projects](${abs("/projects")})`,
      `- [Contact ${site.name}](${abs("/contact")})`,
    ].join("\n"),
    discovery,
  ),
});

const about = (): AgentRoute => ({
  path: "/about",
  title: `About · ${site.name}`,
  description: `About ${site.name}: background, experience, education, and focus areas.`,
  markdown: page(
    `# About ${site.name}`,
    `> ${profile.summary}`,
    ...profile.bio,
    "## Experience",
    timeline(experiences),
    "## Education",
    timeline(education),
    certifications.length ? "## Certificates" : "",
    certList,
    "## Skills",
    skillList,
    "## What I'm looking for",
    site.seeking,
    discovery,
  ),
});

const contact = (): AgentRoute => ({
  path: "/contact",
  title: `Contact · ${site.name}`,
  description: `How to contact ${site.name} about AI/ML roles, freelance work, or collaboration.`,
  markdown: page(
    `# Contact ${site.name}`,
    "If you're hiring, or you need something built (a chatbot for your documents, Urdu text analysis, or an AI tool for your team), email me or send a WhatsApp message. I usually reply within a day.",
    "## Channels",
    contactList,
    "## How to reach me",
    `Email is the most reliable channel. You can also use the contact form on this page, which delivers your name, email address, and message to my inbox. ${site.whatsapp ? `WhatsApp: +${site.whatsapp}.` : "My WhatsApp number is on my resume."}`,
    "When you write, it helps to say what the role or project is, the tools involved, and your timeline. I'm based in Lahore, Pakistan (PKT, UTC+5) and open to remote work.",
    discovery,
  ),
});

const privacy = (): AgentRoute => ({
  path: "/privacy",
  title: `Privacy · ${site.name}`,
  description: `Privacy policy for ${site.url}: what data this personal portfolio collects and why.`,
  markdown: page(
    "# Privacy policy",
    `This is the personal portfolio of ${site.name} at ${site.url}. It has no user accounts, sells nothing, and sets no advertising or tracking cookies. This page explains the little data that is processed when you visit.`,
    "## Analytics",
    "The site uses Cloudflare Web Analytics to count page views. It does not use cookies or local storage for this, and does not build a profile of you. Cloudflare sees standard request data such as the page URL, referrer, browser type, and approximate country.",
    "## Contact form",
    "If you send a message through the contact form, your name, email address, and message are delivered to my inbox through EmailJS. I use them only to reply to you and do not share them with anyone else. You can email me instead if you prefer.",
    "## Third parties",
    "Fonts are loaded from Google Fonts, and the site is hosted on Netlify. Both receive your IP address and browser details as part of serving files. Links to GitHub, LinkedIn, and live project demos take you to sites with their own privacy policies.",
    "## Your choices",
    `The theme preference (light or dark) is stored only in your browser. To ask about or delete anything you sent me, email [${site.email}](mailto:${site.email}).`,
    discovery,
  ),
});

const developers = (): AgentRoute => ({
  path: "/developers",
  title: `For agents and developers · ${site.name}`,
  description: `How AI agents and developers can read ${site.url}: llms.txt, Markdown content negotiation, sitemap, and structured data.`,
  markdown: page(
    "# For agents and developers",
    `This is a personal portfolio, not a product, so there are no API keys, rate limits, or sandbox. Every page is public and can be read as plain Markdown, which is the easiest way for an agent to check ${site.name}'s skills, projects, and contact details.`,
    "## Quickstart",
    "Ask for Markdown with the Accept header. Every page answers with `Content-Type: text/markdown` and `Vary: Accept`; unknown paths return a real 404 with a Markdown body.",
    "```\ncurl -H 'Accept: text/markdown' " + site.url + "/\ncurl -H 'Accept: text/markdown' " + site.url + "/projects/lecture-chat\n```",
    "Every page also has a static Markdown file at `<path>/index.md`, for example `/projects/index.md`.",
    "## Machine-readable files",
    [
      `- [llms.txt](${abs("/llms.txt")}): site index, including when to use this site`,
      `- [sitemap.xml](${abs("/sitemap.xml")}): every page`,
      `- [robots.txt](${abs("/robots.txt")}): all crawlers allowed`,
      "- JSON-LD `Person` data in the head of every page",
    ].join("\n"),
    "## Source code",
    `Project code is public on [GitHub](${site.github.url}). Each project page links to its repository or live demo.`,
    "## Contact",
    `Questions or problems with these endpoints: [${site.email}](mailto:${site.email}).`,
    discovery,
  ),
});

const notesIndex = (): AgentRoute => ({
  path: "/notes",
  title: `Notes · ${site.name}`,
  description: `Short posts by ${site.name} about what I'm building and learning.`,
  markdown: page(
    "# Notes",
    "Short posts about what I'm building and learning.",
    publishedNotes.length
      ? publishedNotes.map((n) => `- [${n.title}](${abs(`/notes/${n.slug}`)})${n.date ? ` (${n.date})` : ""}`).join("\n")
      : "Nothing here yet.",
    discovery,
  ),
});

const noteRoute = (n: Note): AgentRoute => ({
  path: `/notes/${n.slug}`,
  title: `${n.title} · ${site.name}`,
  description: n.body.split("\n\n")[0].replace(/[#*`>[\]]/g, "").slice(0, 160),
  type: "article",
  markdown: page(`# ${n.title}`, n.date, n.body, `[All notes](${abs("/notes")})`),
});

export const notFoundMarkdown = page(
  "# 404: Page not found",
  `There is no page at this address on ${site.url}. It may have been moved or never existed.`,
  "Try one of these instead:",
  [
    `- [Home](${abs("/")})`,
    `- [All projects](${abs("/projects")})`,
    `- [llms.txt](${abs("/llms.txt")}): index of every page for language models`,
    `- [Sitemap](${abs("/sitemap.xml")})`,
  ].join("\n"),
);

let cache: AgentRoute[] | undefined;

/** The route for a path, for page head tags. */
export const getRoute = (path: string): AgentRoute => {
  cache ??= agentRoutes();
  const route = cache.find((r) => r.path === path);
  if (!route) throw new Error(`No agent route for ${path}`);
  return route;
};

export const agentRoutes = (): AgentRoute[] => [
  home(),
  allProjects(),
  ...projects.map(projectRoute),
  about(),
  contact(),
  privacy(),
  developers(),
  // /notes is listed only once a note is published.
  ...(publishedNotes.length ? [notesIndex(), ...publishedNotes.map(noteRoute)] : []),
];

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const inline = (s: string) =>
  escapeHtml(s)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");

/** Converts the small Markdown subset used above (headings, lists, quotes, code fences, links) to HTML. */
export const markdownToHtml = (md: string): string =>
  md
    .trim()
    .split(/\n{2,}/)
    .map((block) => {
      if (block.startsWith("```")) {
        return `<pre><code>${escapeHtml(block.replace(/^```\w*\n?|\n?```$/g, ""))}</code></pre>`;
      }
      const heading = block.match(/^(#{1,6}) (.*)$/);
      if (heading) return `<h${heading[1].length}>${inline(heading[2])}</h${heading[1].length}>`;
      if (block.startsWith("> ")) return `<blockquote><p>${inline(block.slice(2))}</p></blockquote>`;
      if (block.startsWith("- ")) {
        const items = block.split("\n").map((l) => `<li>${inline(l.replace(/^- /, ""))}</li>`);
        return `<ul>${items.join("")}</ul>`;
      }
      return `<p>${inline(block)}</p>`;
    })
    .join("\n");
