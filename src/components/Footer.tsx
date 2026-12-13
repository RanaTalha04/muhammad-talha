import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import { site } from "@/data/site";

const links = [
  { label: "Email", href: `mailto:${site.email}`, external: false },
  { label: "GitHub", href: site.github.url, external: true },
  { label: "LinkedIn", href: site.linkedin.url, external: true },
];

const pages = [
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Privacy", to: "/privacy" },
  { label: "Developers", to: "/developers" },
];

const Footer = () => (
  <footer className="border-t border-border">
    <div className="shell flex flex-col gap-6 py-10 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
      <p>
        © {new Date().getFullYear()} {site.name}
      </p>
      <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
        {pages.map((p) => (
          <li key={p.to}>
            <Link to={p.to} className="transition-colors hover:text-foreground">
              {p.label}
            </Link>
          </li>
        ))}
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              className="transition-colors hover:text-foreground"
              {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {l.label}
              {l.external && <span className="sr-only"> (opens in a new tab)</span>}
            </a>
          </li>
        ))}
        <li>
          <a href="#home" className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground">
            Back to top
            <ArrowUp size={14} aria-hidden />
          </a>
        </li>
      </ul>
    </div>
  </footer>
);

export default Footer;
