import SectionHeading from "@/components/SectionHeading";

interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  points: string[];
  technologies: string[];
}

const experiences: ExperienceItem[] = [
  {
    role: "Data Science Trainee",
    organization: "Machine Learning 1",
    period: "1 month",
    points: [
      "Worked on a heart disease prediction project.",
      "Performed data preprocessing, feature engineering, and exploratory data analysis.",
      "Built and evaluated different machine learning models using Scikit-learn.",
      "Collaborated using Git for version control.",
      "Improved understanding of the complete ML workflow from data preparation to model evaluation.",
    ],
    technologies: ["Python", "Pandas", "Scikit-learn", "Matplotlib"],
  },
];

const Experience = () => (
  <section id="experience" aria-labelledby="experience-title" className="border-t border-border py-24 md:py-32">
    <div className="shell">
      <SectionHeading
        index="02"
        label="Experience"
        id="experience-title"
        title="Hands-on practice."
        lede="Applied machine learning and data science work."
      />

      <ol className="border-t border-border">
        {experiences.map((exp) => (
          <li
            key={`${exp.role}-${exp.organization}`}
            className="grid gap-4 border-b border-border py-10 md:grid-cols-12 md:gap-8"
          >
            <p className="label md:col-span-3 md:pt-1.5">{exp.period}</p>
            <div className="md:col-span-9">
              <h3 className="text-2xl font-semibold tracking-tight">{exp.role}</h3>
              <p className="mt-1 text-primary">{exp.organization}</p>
              <ul className="mt-5 max-w-2xl space-y-2 text-muted-foreground">
                {exp.points.map((point) => (
                  <li key={point} className="relative pl-5">
                    <span aria-hidden className="absolute left-0 top-[0.7em] h-px w-2.5 bg-muted-foreground/60" />
                    {point}
                  </li>
                ))}
              </ul>
              <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <li key={tech} className="tag">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Experience;
