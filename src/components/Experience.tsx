import SectionHeading from "@/components/SectionHeading";
import { experiences, education, type TimelineItem } from "@/data/experience";

const Timeline = ({ items }: { items: TimelineItem[] }) => (
  <ol className="space-y-12">
    {items.map((item) => (
      <li
        key={`${item.title}-${item.organization}`}
        className="grid gap-4 md:grid-cols-12 md:gap-8"
      >
        <div className="label flex gap-3 md:col-span-3 md:flex-col md:gap-1 md:pt-1.5">
          <span>{item.period}</span>
          {item.location && <span>{item.location}</span>}
        </div>
        <div className="md:col-span-9">
          <h4 className="text-2xl font-semibold tracking-tight">{item.title}</h4>
          <p className="mt-1 text-primary">{item.organization}</p>
          <ul className="mt-5 max-w-2xl space-y-2 text-muted-foreground">
            {item.points.map((point) => (
              <li key={point} className="relative pl-5">
                <span aria-hidden className="absolute left-0 top-[0.7em] h-px w-2.5 bg-muted-foreground/60" />
                {point}
              </li>
            ))}
          </ul>
          {item.technologies && item.technologies.length > 0 && (
            <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2">
              {item.technologies.map((tech) => (
                <li key={tech} className="tag">
                  {tech}
                </li>
              ))}
            </ul>
          )}
        </div>
      </li>
    ))}
  </ol>
);

const Experience = () => (
  <section id="experience" aria-labelledby="experience-title" className="border-t border-border py-24 md:py-32">
    <div className="shell">
      <SectionHeading
        id="experience-title"
        title="Experience and education"
        lede="My current role, the hands-on machine learning training behind my move into AI engineering, and my degree."
      />

      <h3 className="mb-8 text-xl font-semibold tracking-tight text-muted-foreground">Experience</h3>
      <Timeline items={experiences} />

      <h3 className="mb-8 mt-20 text-xl font-semibold tracking-tight text-muted-foreground">Education</h3>
      <Timeline items={education} />
    </div>
  </section>
);

export default Experience;
