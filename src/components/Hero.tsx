import { ArrowDownRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import profilePhoto from "@/assets/profile-photo.webp";
import { site } from "@/data/site";

const stack = ["Python", "PyTorch", "Transformers", "LangChain", "ChromaDB", "FastAPI", "Docker"];

const focusAreas = [
  { title: "Machine Learning", detail: "Scikit-learn models served with FastAPI" },
  { title: "NLP", detail: "Urdu and English sentiment, translation" },
  { title: "Generative AI", detail: "RAG apps and local LLMs with Ollama" },
];

const Hero = () => (
  <section id="home" aria-labelledby="hero-title" className="pt-28 md:pt-36">
    <div className="shell">
      <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="label mb-8">Machine Learning · NLP · Generative AI</p>

          <h1 id="hero-title" className="text-display font-semibold">
            {site.name}
          </h1>

          <p className="mt-6 max-w-xl text-xl leading-snug text-foreground/90 md:text-2xl">
            I'm a CS graduate from UET Lahore. I build ML and NLP projects, mostly with{" "}
            <em className="font-medium not-italic text-primary">Python, Transformers and FastAPI</em>.
          </p>

          {/* <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
            My latest one is Lecture Chat, a RAG app that answers questions from my lecture PDFs. Before that I
            trained sentiment models on Urdu and English drama subtitles, and built an offline voice assistant for
            my final year project.
          </p> */}

          <ul aria-label="Focus areas" className="mt-8 grid max-w-xl gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-3">
            {focusAreas.map((area) => (
              <li key={area.title} className="bg-background p-4">
                <p className="font-semibold tracking-tight text-primary">{area.title}</p>
                <p className="mt-1 text-sm leading-snug text-muted-foreground">{area.detail}</p>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-12 px-6 text-[0.95rem]">
              <a href="#projects">
                View projects
                <ArrowDownRight aria-hidden />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 px-6 text-[0.95rem]">
              <a href={site.resume.path} download={site.resume.downloadName}>
                <Download aria-hidden />
                Download resume
              </a>
            </Button>
          </div>

          <div className="mt-10 max-w-xl rounded-lg border border-primary/30 bg-primary/5 p-5">
            <p className="label flex items-center gap-2 text-primary">
              <span aria-hidden className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Currently seeking
            </p>
            <p className="mt-2 leading-relaxed">{site.seeking}</p>
            <p className="label mt-3">{site.location}</p>
          </div>
        </div>

        <figure className="mx-auto w-full max-w-[22rem] lg:col-span-5 lg:mr-0 lg:mt-16">
          <div className="aspect-[4/5] overflow-hidden rounded-lg border border-border bg-secondary">
            <img
              src={profilePhoto}
              alt="Portrait of Muhammad Talha"
              width={720}
              height={900}
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="label mt-3 flex justify-between">
            <span>{site.name}</span>
            <span>{site.title}</span>
          </figcaption>
        </figure>
      </div>

      <div className="mt-20 border-y border-border py-5 md:mt-24">
        <ul aria-label="Core stack" className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm text-muted-foreground">
          {stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Hero;
