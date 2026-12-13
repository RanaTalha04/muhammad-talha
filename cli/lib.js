/** Maps CLI arguments to a portfolio page. Pure, so it can be tested without the network. */
export const SITE = "https://talhashahid.netlify.app";

export const USAGE = `Usage: npx talhashahid [command]

Prints pages from ${SITE} as Markdown.

Commands:
  (none)            Summary, experience, featured projects, contact
  about             Background, focus areas, experience, education
  projects          Every project, with tools and links
  project <slug>    One project, e.g. "project lecture-chat"
  contact           Email, LinkedIn, GitHub, resume
  resume            Print the resume PDF URL
  llms              Print llms.txt (site index for language models)

Options:
  -h, --help        Show this help
  -v, --version     Show the version`;

const pages = { about: "/about", projects: "/projects", contact: "/contact" };

/** Returns { help } | { version } | { print: string } | { url: string } | { error: string }. */
export const resolve = (args) => {
  const [cmd, arg] = args;
  if (cmd === "-h" || cmd === "--help" || cmd === "help") return { help: true };
  if (cmd === "-v" || cmd === "--version") return { version: true };
  if (!cmd) return { url: `${SITE}/index.md` };
  if (cmd in pages) return { url: `${SITE}${pages[cmd]}/index.md` };
  if (cmd === "project") {
    if (!arg || !/^[a-z0-9-]+$/.test(arg)) return { error: 'Give a project slug, e.g. "project lecture-chat". Run "projects" to list them.' };
    return { url: `${SITE}/projects/${arg}/index.md` };
  }
  if (cmd === "resume") return { print: `${SITE}/resumes/Muhammad_Talha_Resume.pdf` };
  if (cmd === "llms") return { url: `${SITE}/llms.txt` };
  return { error: `Unknown command "${cmd}".` };
};
