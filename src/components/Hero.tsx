import { ArrowDownRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import profilePhoto from "@/assets/profile-photo.jpg";
import { site } from "@/data/site";

const stack = ["Python", "PyTorch", "Transformers", "LangChain", "ChromaDB", "FastAPI", "Docker"];

const Hero = () => (
  <section id="home" aria-labelledby="hero-title" className="pt-28 md:pt-36">
    <div className="shell">
      <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="label mb-8">Machine Learning · NLP · Generative AI</p>

          <h1 id="hero-title" className="text-display font-semibold">
            {site.name}
          </h1>

          <p className="mt-6 max-w-xl text-xl leading-snug text-foreground/90 md:text-2xl">
            I build machine learning and NLP systems, from model training to{" "}
            <em className="font-medium not-italic text-primary">RAG applications</em> and FastAPI services.
          </p>

          <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
            Computer Science graduate working across classical ML, NLP, and Generative AI. Recent work includes a
            deployed RAG app for lecture notes, an offline voice assistant, and bilingual Urdu-English language
            models.
          </p>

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

          <p className="label mt-10 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-2">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-primary" />
              Open to AI/ML opportunities
            </span>
            <span aria-hidden>/</span>
            <span>{site.location}</span>
          </p>
        </div>

        <figure className="mx-auto w-full max-w-[22rem] lg:col-span-5 lg:mr-0">
          <div className="aspect-[4/5] overflow-hidden rounded-lg border border-border bg-secondary">
            <img
              src={profilePhoto}
              alt="Portrait of Muhammad Talha"
              width={450}
              height={800}
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-[center_22%]"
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
