export interface Certification {
  title: string;
  issuer: string;
  /** e.g. "May 2026" */
  date?: string;
  /** Verification page or a PDF in /public, e.g. "/certificates/sql.pdf". */
  url?: string;
}

/**
 * Most recent first. The section and its nav link stay hidden while empty.
 * Example:
 *   { title: "Claude Code in Action", issuer: "Anthropic", date: "2026", url: "https://..." },
 */
export const certifications: Certification[] = [
  { title: "Machine Learning Specialization", issuer: "Stanford / DeepLearning.AI (Coursera)", date: "2025" },
  { title: "Intermediate SQL", issuer: "DataCamp", date: "2025" },
  { title: "Introduction to Deep Learning with PyTorch", issuer: "DataCamp", date: "2025"},
  { title: "AI Strategy", issuer: "DataCamp" , date: "2025"},
];
