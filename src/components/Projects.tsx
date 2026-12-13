import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import { featuredProjects, projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import { counterText, visibleRange } from "@/lib/carousel";

const featured = featuredProjects;

const usePrefersReducedMotion = () => {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
};

const controlButton =
  "inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:border-foreground/40 hover:bg-secondary disabled:pointer-events-none disabled:opacity-35";

const Projects = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);
  const [inView, setInView] = useState<number[]>([]);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const [snapCount, setSnapCount] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  // Keep counter, dots and button state in sync with Embla. The number of
  // snap points changes with the breakpoint (1, 2 or 3 cards visible), so
  // it is re-read on every reInit.
  useEffect(() => {
    if (!api) return;
    const sync = () => {
      setSelected(api.selectedScrollSnap());
      setInView(api.slidesInView());
      setSnapCount(api.scrollSnapList().length);
      setCanPrev(api.canScrollPrev());
      setCanNext(api.canScrollNext());
    };
    sync();
    api.on("select", sync).on("reInit", sync).on("slidesInView", sync);
    return () => {
      api.off("select", sync).off("reInit", sync).off("slidesInView", sync);
    };
  }, [api]);

  // A focused arrow that becomes disabled drops focus to <body>. After the
  // re-render, hand focus to the other arrow so keyboard users keep their place.
  const lastArrow = useRef<"prev" | "next" | null>(null);
  useEffect(() => {
    const lost = (arrow: HTMLButtonElement | null) =>
      document.activeElement === arrow || document.activeElement === document.body;
    if (!canNext && lastArrow.current === "next" && lost(nextRef.current)) prevRef.current?.focus();
    if (!canPrev && lastArrow.current === "prev" && lost(prevRef.current)) nextRef.current?.focus();
  }, [canPrev, canNext]);

  const goTo = useCallback((i: number) => api?.scrollTo(i, reducedMotion), [api, reducedMotion]);
  const prev = useCallback(() => {
    lastArrow.current = "prev";
    goTo(selected - 1);
  }, [goTo, selected]);
  const next = useCallback(() => {
    lastArrow.current = "next";
    goTo(selected + 1);
  }, [goTo, selected]);

  const counter = counterText(visibleRange(inView, featured.length));

  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-border py-24 md:py-32">
      <div className="shell">
        <SectionHeading
          index="03"
          label="Selected work"
          id="projects-title"
          title="Projects"
          lede="Each one has the code or a live demo. Click a project to see how it works and how well it did."
        >
          <div className="flex shrink-0 items-center gap-4 md:pb-1">
            <p className="label whitespace-nowrap tabular-nums" aria-live="polite" aria-atomic="true">
              <span aria-hidden>
                <span className="text-foreground">{counter.range}</span> / {counter.total}
              </span>
              <span className="sr-only">{counter.spoken}</span>
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                className={controlButton}
                ref={prevRef}
                onClick={prev}
                disabled={!canPrev}
                aria-controls="project-carousel"
                aria-label="Previous projects"
              >
                <ArrowLeft size={17} aria-hidden />
              </button>
              <button
                type="button"
                className={controlButton}
                ref={nextRef}
                onClick={next}
                disabled={!canNext}
                aria-controls="project-carousel"
                aria-label="Next projects"
              >
                <ArrowRight size={17} aria-hidden />
              </button>
            </div>
          </div>
        </SectionHeading>

        <Carousel
          id="project-carousel"
          setApi={setApi}
          opts={{ align: "start", containScroll: "trimSnaps", loop: false, duration: 28, inViewThreshold: 0.6 }}
          aria-label="Featured projects"
        >
          <CarouselContent className="-ml-5">
            {featured.map((project, i) => (
              <CarouselItem
                key={project.slug}
                aria-label={`${i + 1} of ${featured.length}`}
                className="basis-[88%] pl-5 sm:basis-[70%] md:basis-1/2 xl:basis-1/3"
              >
                <ProjectCard project={project} index={i} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        <div className="mt-8 flex flex-col-reverse items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          {snapCount > 1 ? (
            <div className="flex items-center gap-1" role="group" aria-label="Choose slide">
              {Array.from({ length: snapCount }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={i === selected ? "true" : undefined}
                  className="group/dot flex h-8 items-center px-1"
                >
                  <span
                    className={cn(
                      "block h-0.5 rounded-full transition-all",
                      i === selected ? "w-8 bg-foreground" : "w-4 bg-border group-hover/dot:bg-muted-foreground",
                    )}
                  />
                </button>
              ))}
            </div>
          ) : (
            <span />
          )}
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary"
          >
            All {projects.length} projects
            <ArrowRight size={15} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Projects;
