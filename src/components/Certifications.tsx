import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { certifications } from "@/data/certifications";
import Todo from "@/components/Todo";

const Certifications = () => {
  if (certifications.length === 0) return null;

  return (
    <section id="certifications" aria-labelledby="certifications-title" className="border-t border-border py-24 md:py-32">
      <div className="shell">
        <SectionHeading id="certifications-title" title="Certificates" />
        <ul className="max-w-3xl space-y-6">
          {certifications.map((cert) => (
            <li key={`${cert.issuer}-${cert.title}`}>
              <h3 className="text-lg font-semibold leading-snug tracking-tight">
                {cert.url ? (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-primary"
                  >
                    {cert.title}
                    <ArrowUpRight size={15} aria-hidden />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : (
                  cert.title
                )}
              </h3>
              <p className="mt-1 text-muted-foreground">
                {cert.issuer}
                {cert.date && <>, {cert.date}</>}
              </p>
            </li>
          ))}
        </ul>
        {certifications.some((c) => !c.url) && (
          <Todo>certificate links (url in src/data/certifications.ts); titles link once set</Todo>
        )}
      </div>
    </section>
  );
};

export default Certifications;
