import { ArrowUpRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";

const Resume = () => (
  <section id="resume" aria-labelledby="resume-title" className="border-t border-border py-20 md:py-24">
    <div className="shell grid gap-8 md:grid-cols-12 md:items-end">
      <div className="md:col-span-7">
        <p className="label mb-5 flex items-center gap-3">
          <span className="text-primary">05</span>
          <span aria-hidden className="h-px w-8 bg-border" />
          <span>Resume</span>
        </p>
        <h2 id="resume-title" className="text-heading-1 font-semibold">
          The one-page version.
        </h2>
        <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted-foreground">
          Education, skills, and projects in a single PDF.
        </p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row md:col-span-5 md:justify-end">
        <Button asChild size="lg" className="h-12 px-6">
          <a href={site.resume.path} download={site.resume.downloadName}>
            <Download aria-hidden />
            Download PDF
          </a>
        </Button>
        <Button asChild size="lg" variant="outline" className="h-12 px-6">
          <a href={site.resume.path} target="_blank" rel="noopener noreferrer">
            View in browser
            <ArrowUpRight aria-hidden />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </Button>
      </div>
    </div>
  </section>
);

export default Resume;
