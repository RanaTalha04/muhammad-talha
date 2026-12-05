import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** Section number shown in the mono label, e.g. "02". */
  index: string;
  label: string;
  title: ReactNode;
  lede?: ReactNode;
  id?: string;
  className?: string;
  children?: ReactNode;
}

/**
 * Left-aligned section header: a mono "02 / Experience" label above the h2.
 * `children` renders on the right on wide screens (used for carousel controls).
 */
const SectionHeading = ({ index, label, title, lede, id, className, children }: SectionHeadingProps) => (
  <div className={cn("mb-10 md:mb-14", className)}>
    <p className="label mb-5 flex items-center gap-3">
      <span className="text-primary">{index}</span>
      <span aria-hidden className="h-px w-8 bg-border" />
      <span>{label}</span>
    </p>
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <h2 id={id} className="text-heading-1 font-semibold text-balance">
          {title}
        </h2>
        {lede && <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{lede}</p>}
      </div>
      {children}
    </div>
  </div>
);

export default SectionHeading;
