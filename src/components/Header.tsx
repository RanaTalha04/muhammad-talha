import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Github, Linkedin, Mail, Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { useActiveSection } from "@/hooks/use-active-section";
import { navSections, site } from "@/data/site";
import { cn } from "@/lib/utils";
import { visibleNotes } from "@/data/notes";

const sectionIds = navSections.map((s) => s.id);

/** The Notes link stays hidden until a note is published (drafts count in `npm run dev`). */
const hasNotes = visibleNotes.length > 0;

const socialLinks = [
  { href: `mailto:${site.email}`, label: "Email Muhammad Talha", icon: Mail, external: false },
  { href: site.github.url, label: "GitHub profile", icon: Github, external: true },
  { href: site.linkedin.url, label: "LinkedIn profile", icon: Linkedin, external: true },
];

const iconLink =
  "inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground";

const Header = () => {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);

  // Close the mobile menu on Escape or when the viewport grows past lg.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onResize = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-sm">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <div className="shell flex h-16 items-center justify-between gap-6">
        <a href="#home" className="shrink-0 whitespace-nowrap text-[0.95rem] font-semibold tracking-tight">
          {site.name}
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navSections.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "true" : undefined}
                  className={cn(
                    "relative rounded-md px-3 py-2 text-sm transition-colors hover:text-foreground",
                    active === id ? "text-foreground" : "text-muted-foreground",
                  )}
                >
                  {label}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-x-3 -bottom-px h-px bg-primary transition-opacity",
                      active === id ? "opacity-100" : "opacity-0",
                    )}
                  />
                </a>
              </li>
            ))}
            {hasNotes && (
              <li>
                <Link
                  to="/notes"
                  className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Notes
                </Link>
              </li>
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <div className="hidden items-center gap-1 lg:flex">
            {socialLinks.map(({ href, label, icon: Icon, external }) => (
              <a
                key={href}
                href={href}
                aria-label={external ? `${label} (opens in a new tab)` : label}
                title={label}
                className={iconLink}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <Icon size={17} aria-hidden />
              </a>
            ))}
            <span aria-hidden className="mx-1 h-5 w-px bg-border" />
          </div>
          <ThemeToggle />
          <button
            type="button"
            className={cn(iconLink, "lg:hidden")}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border bg-background lg:hidden">
          <ul className="shell flex flex-col py-2">
            {navSections.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === id ? "true" : undefined}
                  className="flex items-baseline gap-4 border-b border-border/60 py-3 text-base last:border-0"
                >
                  <span className={active === id ? "text-primary" : undefined}>{label}</span>
                </a>
              </li>
            ))}
            {hasNotes && (
              <li>
                <Link to="/notes" onClick={() => setOpen(false)} className="flex border-b border-border/60 py-3 text-base last:border-0">
                  Notes
                </Link>
              </li>
            )}
          </ul>
          <div className="shell flex gap-1 pb-4">
            {socialLinks.map(({ href, label, icon: Icon, external }) => (
              <a
                key={href}
                href={href}
                aria-label={external ? `${label} (opens in a new tab)` : label}
                className={iconLink}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <Icon size={18} aria-hidden />
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
