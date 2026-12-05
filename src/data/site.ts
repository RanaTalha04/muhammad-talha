/** Single source of truth for personal details and contact links. */
export const site = {
  name: "Muhammad Talha",
  /** Public site origin, no trailing slash. Also update index.html, sitemap.xml and robots.txt. */
  url: "https://muhammad-talha.lovable.app",
  title: "Machine Learning Engineer",
  location: "Pakistan · open to remote",
  email: "muhammadtalhashahid2005@gmail.com",
  github: { url: "https://github.com/RanaTalha04", handle: "RanaTalha04" },
  linkedin: { url: "https://www.linkedin.com/in/muhammadtaalhaa/", handle: "muhammadtaalhaa" },
  resume: {
    path: "/resumes/Muhammad_Talha_Resume_ai.pdf",
    downloadName: "Muhammad_Talha_Resume.pdf",
  },
} as const;

export const navSections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof navSections)[number]["id"];
