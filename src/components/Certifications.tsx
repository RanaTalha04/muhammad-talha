import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { certifications } from "@/data/certifications";

const Certifications = () => {
  if (certifications.length === 0) return null;

  return (
    <section id="certifications" aria-labelledby="certifications-title" className="border-t border-border py-24 md:py-32">
      <div className="shell">
        <SectionHeading
          index="05"
          label="Certifications"
          id="certifications-title"
          title="Always learning."
          lede="Courses and certificates that back up the skills above."
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => (
            <li
              key={`${cert.issuer}-${cert.title}`}
              className="flex flex-col rounded-lg border border-border bg-card p-6 transition-colors hover:border-foreground/30"
            >
              <p className="label">
                <span className="text-primary">{cert.issuer}</span>
                {cert.date && (
                  <>
                    <span aria-hidden> · </span>
                    {cert.date}
                  </>
                )}
              </p>
              <h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight">{cert.title}</h3>
              {cert.url ? (
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-1 pt-6 text-sm text-muted-foreground transition-colors hover:text-primary"
                  aria-label={`View certificate: ${cert.title} (opens in a new tab)`}
                >
                  View certificate
                  <ArrowUpRight size={15} aria-hidden />
                </a>
              ) : (
                // Placeholder until a link is added in src/data/certifications.ts.
                <span
                  aria-disabled="true"
                  title="Link coming soon"
                  className="mt-auto inline-flex cursor-not-allowed items-center gap-1 pt-6 text-sm text-muted-foreground/60"
                >
                  View certificate
                  <ArrowUpRight size={15} aria-hidden />
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Certifications;
