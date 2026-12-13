import SectionHeading from "@/components/SectionHeading";

const focusAreas = [
  {
    title: "Machine learning",
    description: "Classifiers and regressors in Scikit-learn, like a heart disease model I tuned to 87% accuracy.",
  },
  {
    title: "NLP",
    description: "Sentiment analysis and translation on 160K+ Pakistani drama subtitles in Urdu and English.",
  },
  {
    title: "Generative AI",
    description: "RAG with LangChain and ChromaDB, and assistants running on local models through Ollama.",
  },
  {
    title: "Deployment",
    description: "FastAPI services packaged with Docker, and a live app on Render.",
  },
];

const About = () => (
  <section id="about" aria-labelledby="about-title" className="py-24 md:py-32">
    <div className="shell">
      <SectionHeading index="01" label="About" id="about-title" title="A bit about me." />

      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="space-y-5 text-lg leading-relaxed text-muted-foreground lg:col-span-6">
          <p>
            I'm <span className="font-medium text-foreground">Muhammad Talha</span>. I finished my BS in Computer
            Science at UET Lahore in 2026, and I'm now working at UBL while I look for my first AI engineering job.
          </p>
          <p>
            I got into machine learning through university coursework and kept going with my own projects. Most of
            them are in NLP, partly because there isn't much tooling for Urdu, so there's always something to build.
          </p>
          <p>
            Where I want to go next is where AI meets the physical world. Outside of work I've been reading about and
            experimenting with robotics, electronics, and computer vision, and I'm curious about AI agents that can use
            tools and act on their own. At DevFest 2026 in Lahore, I attended a workshop on building agents with
            Google's Agent Development Kit (ADK). I'm still early with most of it, but it's what I keep coming back to.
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
