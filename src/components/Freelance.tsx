import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { freelance } from "@/data/freelance";
import { site } from "@/data/site";

const Freelance = () => (
  <section id="freelance" aria-labelledby="freelance-title" className="border-t border-border py-24 md:py-32">
    <div className="shell">
      <SectionHeading index="05" label="Freelance" id="freelance-title" title="Freelance work" lede={freelance.intro} />

      <ul className="max-w-3xl space-y-8">
        {freelance.rows.map((row) => (
          <li key={row.slug}>
            <h3 className="text-xl font-semibold tracking-tight">{row.title}</h3>
            <p className="mt-2 text-lg leading-relaxed text-muted-foreground">
              {row.text}{" "}
              <Link to={`/projects/${row.slug}`} className="text-link text-foreground">
                Like {row.like}
              </Link>
              .
            </p>
          </li>
        ))}
      </ul>

      <a
        href={`mailto:${site.email}?subject=${encodeURIComponent("Project enquiry")}`}
        className="group mt-10 inline-flex items-center gap-2 font-medium transition-colors hover:text-primary"
      >
        Email me about a project
        <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
      </a>
    </div>
  </section>
);

export default Freelance;
