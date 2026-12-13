import { certifications } from "@/data/certifications";
import { SITE_URL } from "@/data/url";

/** Single source of truth for personal details and contact links. */
export const site = {
  name: "Muhammad Talha",
  /** Shown under the name in the hero. If you change it, update the &text= font subset in index.html. */
  nameUrdu: "محمد طلحہ",
  /** Public site origin; change it in src/data/url.ts. */
  url: SITE_URL,
  title: "AI Engineer",
  location: "Lahore, Pakistan · open to remote",
  /** Shown in the hero's "Looking for work" box. */
  seeking:
    "AI and ML engineering jobs in Lahore or remote, full-time or part-time. I also take freelance AI projects.",
  /**
   * TODO(placeholder): when you can start, e.g. "right away" or "after one month's notice".
   * Empty hides the sentence.
   */
  startDate: "right away" as string,
  /**
   * TODO(placeholder): WhatsApp number in international format, digits only (e.g. "923001234567").
   * Empty hides the WhatsApp button.
   */
  whatsapp: "923256921569" as string,
  /** TODO(placeholder): Upwork/Fiverr profile URL. Empty hides the link. */
  freelanceUrl: "" as string,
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
  { id: "freelance", label: "Freelance" },
  ...(certifications.length > 0 ? ([{ id: "certifications", label: "Certificates" }] as const) : []),
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof navSections)[number]["id"];
