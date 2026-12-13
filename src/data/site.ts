import { certifications } from "@/data/certifications";
import { SITE_URL } from "@/data/url";

/** Single source of truth for personal details and contact links. */
export const site = {
  name: "Muhammad Talha",
  /** Public site origin; change it in src/data/url.ts. */
  url: SITE_URL,
  title: "AI Engineer",
  location: "Lahore, Pakistan · open to remote",
  /** Shown in the hero's "Currently seeking" callout. */
  seeking:
    "Full-time, part-time roles in AI engineering, machine learning. Also open to freelance AI projects.",
  email: "rm.talha2005@gmail.com",
  github: { url: "https://github.com/RanaTalha04", handle: "RanaTalha04" },
  linkedin: { url: "https://www.linkedin.com/in/muhammadtaalhaa/", handle: "muhammadtaalhaa" },
  resume: {
    path: "/resumes/Muhammad_Talha_Resume.pdf",
    downloadName: "Muhammad_Talha_Resume.pdf",
  },
  /**
   * GoatCounter site code for free, cookie-free visitor stats.
   * Sign up at https://www.goatcounter.com, then put your code here,
   * e.g. "talhashahid" for talhashahid.goatcounter.com. Empty = disabled.
   */
  goatcounterCode: "" as string,
} as const;

export const navSections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  ...(certifications.length > 0 ? ([{ id: "certifications", label: "Certifications" }] as const) : []),
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof navSections)[number]["id"];
