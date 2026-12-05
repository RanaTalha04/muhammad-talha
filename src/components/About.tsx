import SectionHeading from "@/components/SectionHeading";

const focusAreas = [
  {
    title: "Machine learning",
    description: "Designing and training models for real-world problems with Python and Scikit-learn.",
  },
  {
    title: "Data analysis",
    description: "Cleaning, visualising, and interpreting datasets to find the trends that drive decisions.",
  },
  {
    title: "Deployment",
    description: "Serving models behind FastAPI and Streamlit apps, packaged with Docker.",
  },
  {
    title: "NLP & Generative AI",
    description: "Transformers, retrieval-augmented generation, and local LLM workflows.",
  },
];

const About = () => (
  <section id="about" aria-labelledby="about-title" className="py-24 md:py-32">
    <div className="shell">
      <SectionHeading index="01" label="About" id="about-title" title="From raw data to working software." />

      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="space-y-5 text-lg leading-relaxed text-muted-foreground lg:col-span-6">
          <p>
            I'm <span className="font-medium text-foreground">Muhammad Talha</span>, a Computer Science graduate who
            enjoys turning raw data into practical, real-world solutions.
          </p>
          <p>
            I like building projects end to end: cleaning data and engineering features, training and evaluating
            models, then deploying them where people can use them. Lately most of that work sits in NLP and
            Generative AI.
          </p>
        </div>

        <dl className="divide-y divide-border border-y border-border lg:col-span-6">
          {focusAreas.map((area, i) => (
            <div key={area.title} className="grid grid-cols-[2.5rem_1fr] gap-x-4 py-5">
              <span className="label pt-1">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <dt className="font-medium">{area.title}</dt>
                <dd className="mt-1 text-muted-foreground">{area.description}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);

export default About;
