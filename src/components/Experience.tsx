import SectionHeading from "@/components/SectionHeading";

interface TimelineItem {
  title: string;
  organization: string;
  period: string;
  location?: string;
  points: string[];
  technologies?: string[];
}

// Most recent first.
const experiences: TimelineItem[] = [
  {
    title: "Customer Service Representative",
    organization: "UBL (United Bank Limited)",
    period: "Oct 2026 - Present",
    location: "Lahore",
    points: ["Current role while I transition into AI engineering."],
  },
  {
    title: "Data Science Trainee",
    organization: "Machine Learning 1",
    period: "Jun 2026 - Jul 2026",
    location: "Lahore",
    points: [
      "Built an end-to-end predictive system in Python and Scikit-learn on the Heart Disease dataset to classify patient clinical risk.",
      "Benchmarked Logistic Regression, SVM, KNN, Decision Trees, and Naive Bayes classifiers.",
      "Tuned the best Logistic Regression model to 87% accuracy and an 88% F1-score.",
    ],
    technologies: ["Python", "Scikit-learn", "Pandas", "Matplotlib"],
  },
];

const education: TimelineItem[] = [
  {
    title: "BS in Computer Science",
    organization: "University of Engineering and Technology (UET), Lahore",
    period: "2022 - 2026",
    location: "Lahore",
    points: [
      "Coursework: Machine Learning, Artificial Intelligence, NLP, Data Science, Databases, Data Structures, Object-Oriented Programming.",
    ],
  },
];

const Timeline = ({ items }: { items: TimelineItem[] }) => (
  <ol className="border-t border-border">
    {items.map((item) => (
      <li
        key={`${item.title}-${item.organization}`}
        className="grid gap-4 border-b border-border py-10 md:grid-cols-12 md:gap-8"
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
        index="02"
        label="Experience & education"
        id="experience-title"
        title="Work so far."
        lede="My current role, the hands-on machine learning training behind my move into AI engineering, and my degree."
      />

      <h3 className="label mb-4">Experience</h3>
      <Timeline items={experiences} />

      <h3 className="label mb-4 mt-16">Education</h3>
      <Timeline items={education} />
    </div>
  </section>
);

export default Experience;
